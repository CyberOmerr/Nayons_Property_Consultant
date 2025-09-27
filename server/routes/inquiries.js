const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');
const { logger } = require('../utils/logger');

const router = express.Router();

// @route   GET /api/inquiries
// @desc    Get all inquiries with filtering and pagination
// @access  Private (Agent/Admin)
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['new', 'contacted', 'viewing-scheduled', 'negotiating', 'closed-won', 'closed-lost', 'follow-up']),
  query('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
  query('type').optional().isIn(['general', 'viewing', 'price', 'financing', 'investment', 'rental']),
  query('agent').optional().isMongoId(),
  query('property').optional().isMongoId(),
  query('isRead').optional().isBoolean(),
  query('sortBy').optional().isIn(['createdAt', 'priority', 'status', 'updatedAt']),
  query('sortOrder').optional().isIn(['asc', 'desc'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      page = 1,
      limit = 20,
      status,
      priority,
      type,
      agent,
      property,
      isRead,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (type) filter.type = type;
    if (agent) filter.agent = agent;
    if (property) filter.property = property;
    if (isRead !== undefined) filter.isRead = isRead === 'true';

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const inquiries = await Inquiry.find(filter)
      .populate('property', 'title location price images')
      .populate('agent', 'name email phone profile.avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Inquiry.countDocuments(filter);

    res.json({
      success: true,
      data: {
        inquiries,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalItems: total,
          itemsPerPage: parseInt(limit),
          hasNextPage: skip + parseInt(limit) < total,
          hasPrevPage: parseInt(page) > 1
        }
      }
    });

  } catch (error) {
    logger.error('Get inquiries error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching inquiries'
    });
  }
});

// @route   GET /api/inquiries/stats
// @desc    Get inquiry statistics
// @access  Private (Agent/Admin)
router.get('/stats', async (req, res) => {
  try {
    const { agentId, dateRange } = req.query;
    
    const match = {};
    if (agentId) match.agent = agentId;
    if (dateRange) {
      const dates = dateRange.split(',');
      match.createdAt = {
        $gte: new Date(dates[0]),
        $lte: new Date(dates[1])
      };
    }

    const stats = await Inquiry.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityStats = await Inquiry.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const typeStats = await Inquiry.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalInquiries = await Inquiry.countDocuments(match);
    const unreadInquiries = await Inquiry.countDocuments({ ...match, isRead: false });

    res.json({
      success: true,
      data: {
        totalInquiries,
        unreadInquiries,
        byStatus: stats,
        byPriority: priorityStats,
        byType: typeStats
      }
    });

  } catch (error) {
    logger.error('Get inquiry stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching inquiry statistics'
    });
  }
});

// @route   GET /api/inquiries/:id
// @desc    Get single inquiry by ID
// @access  Private (Agent/Admin)
router.get('/:id', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id)
      .populate('property', 'title location price images agent')
      .populate('agent', 'name email phone profile.avatar')
      .populate('notes.addedBy', 'name email');

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    // Mark as read if not already
    if (!inquiry.isRead) {
      await inquiry.markAsRead();
    }

    res.json({
      success: true,
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Get inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching inquiry'
    });
  }
});

// @route   POST /api/inquiries
// @desc    Create new inquiry
// @access  Public
router.post('/', [
  body('property').isMongoId().withMessage('Valid property ID is required'),
  body('agent').isMongoId().withMessage('Valid agent ID is required'),
  body('client.name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('client.email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('client.phone').isMobilePhone().withMessage('Valid phone number is required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  body('type').optional().isIn(['general', 'viewing', 'price', 'financing', 'investment', 'rental']),
  body('source').optional().isIn(['website', 'whatsapp', 'phone', 'email', 'referral', 'social-media', 'walk-in'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const inquiryData = req.body;

    // Verify property exists
    const property = await Property.findById(inquiryData.property);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    const inquiry = new Inquiry(inquiryData);
    await inquiry.save();

    await inquiry.populate('property', 'title location price images');
    await inquiry.populate('agent', 'name email phone profile.avatar');

    logger.info(`New inquiry created for property: ${property.title}`);

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Create inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating inquiry'
    });
  }
});

// @route   PUT /api/inquiries/:id/status
// @desc    Update inquiry status
// @access  Private (Agent/Admin)
router.put('/:id/status', [
  body('status').isIn(['new', 'contacted', 'viewing-scheduled', 'negotiating', 'closed-won', 'closed-lost', 'follow-up']).withMessage('Invalid status'),
  body('notes').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, notes } = req.body;
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    await inquiry.updateStatus(status, req.user?.id);

    if (notes) {
      await inquiry.addNote(notes, req.user?.id);
    }

    await inquiry.populate('property', 'title location price images');
    await inquiry.populate('agent', 'name email phone profile.avatar');

    logger.info(`Inquiry status updated: ${inquiry._id} -> ${status}`);

    res.json({
      success: true,
      message: 'Inquiry status updated successfully',
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Update inquiry status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating inquiry status'
    });
  }
});

// @route   POST /api/inquiries/:id/notes
// @desc    Add note to inquiry
// @access  Private (Agent/Admin)
router.post('/:id/notes', [
  body('text').trim().isLength({ min: 1 }).withMessage('Note text is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { text } = req.body;
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    await inquiry.addNote(text, req.user?.id);

    await inquiry.populate('notes.addedBy', 'name email');

    logger.info(`Note added to inquiry: ${inquiry._id}`);

    res.json({
      success: true,
      message: 'Note added successfully',
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Add inquiry note error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding note'
    });
  }
});

// @route   POST /api/inquiries/:id/follow-up
// @desc    Schedule follow-up for inquiry
// @access  Private (Agent/Admin)
router.post('/:id/follow-up', [
  body('scheduledDate').isISO8601().withMessage('Valid scheduled date is required'),
  body('notes').optional().isString(),
  body('assignedTo').optional().isMongoId()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { scheduledDate, notes, assignedTo } = req.body;
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    await inquiry.scheduleFollowUp(new Date(scheduledDate), notes, assignedTo);

    await inquiry.populate('followUp.assignedTo', 'name email phone');

    logger.info(`Follow-up scheduled for inquiry: ${inquiry._id}`);

    res.json({
      success: true,
      message: 'Follow-up scheduled successfully',
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Schedule follow-up error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while scheduling follow-up'
    });
  }
});

// @route   PUT /api/inquiries/:id/follow-up/complete
// @desc    Mark follow-up as completed
// @access  Private (Agent/Admin)
router.put('/:id/follow-up/complete', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    await inquiry.completeFollowUp();

    logger.info(`Follow-up completed for inquiry: ${inquiry._id}`);

    res.json({
      success: true,
      message: 'Follow-up marked as completed',
      data: { inquiry }
    });

  } catch (error) {
    logger.error('Complete follow-up error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while completing follow-up'
    });
  }
});

// @route   DELETE /api/inquiries/:id
// @desc    Delete inquiry
// @access  Private (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    await Inquiry.findByIdAndDelete(req.params.id);

    logger.info(`Inquiry deleted: ${inquiry._id}`);

    res.json({
      success: true,
      message: 'Inquiry deleted successfully'
    });

  } catch (error) {
    logger.error('Delete inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting inquiry'
    });
  }
});

module.exports = router;
