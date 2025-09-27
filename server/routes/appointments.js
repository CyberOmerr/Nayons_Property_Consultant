const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');
const { logger } = require('../utils/logger');

const router = express.Router();

// @route   GET /api/appointments
// @desc    Get all appointments with filtering and pagination
// @access  Private (Agent/Admin)
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'rescheduled', 'no-show']),
  query('type').optional().isIn(['property-viewing', 'consultation', 'meeting', 'call', 'video-call']),
  query('agent').optional().isMongoId(),
  query('property').optional().isMongoId(),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('sortBy').optional().isIn(['scheduledDate', 'createdAt', 'status']),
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
      type,
      agent,
      property,
      startDate,
      endDate,
      sortBy = 'scheduledDate',
      sortOrder = 'asc'
    } = req.query;

    // Build filter object
    const filter = {};

    if (status) filter.status = status;
    if (type) filter.type = type;
    if (agent) filter.agent = agent;
    if (property) filter.property = property;

    // Date range filter
    if (startDate || endDate) {
      filter.scheduledDate = {};
      if (startDate) filter.scheduledDate.$gte = new Date(startDate);
      if (endDate) filter.scheduledDate.$lte = new Date(endDate);
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const appointments = await Appointment.find(filter)
      .populate('property', 'title location price images')
      .populate('agent', 'name email phone profile.avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Appointment.countDocuments(filter);

    res.json({
      success: true,
      data: {
        appointments,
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
    logger.error('Get appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointments'
    });
  }
});

// @route   GET /api/appointments/calendar
// @desc    Get appointments for calendar view
// @access  Private (Agent/Admin)
router.get('/calendar', [
  query('agent').optional().isMongoId(),
  query('startDate').isISO8601().withMessage('Start date is required'),
  query('endDate').isISO8601().withMessage('End date is required')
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

    const { agent, startDate, endDate } = req.query;

    const appointments = await Appointment.getAppointmentsForDateRange(
      agent,
      new Date(startDate),
      new Date(endDate)
    );

    res.json({
      success: true,
      data: { appointments }
    });

  } catch (error) {
    logger.error('Get calendar appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching calendar appointments'
    });
  }
});

// @route   GET /api/appointments/:id
// @desc    Get single appointment by ID
// @access  Private (Agent/Admin)
router.get('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('property', 'title location price images agent')
      .populate('agent', 'name email phone profile.avatar')
      .populate('cancellation.cancelledBy', 'name email')
      .populate('rescheduleHistory.rescheduledBy', 'name email');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: { appointment }
    });

  } catch (error) {
    logger.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointment'
    });
  }
});

// @route   POST /api/appointments
// @desc    Create new appointment
// @access  Private (Agent/Admin)
router.post('/', [
  body('client.name').trim().isLength({ min: 2 }).withMessage('Client name is required'),
  body('client.email').isEmail().normalizeEmail().withMessage('Valid client email is required'),
  body('client.phone').isMobilePhone().withMessage('Valid client phone is required'),
  body('agent').isMongoId().withMessage('Valid agent ID is required'),
  body('type').isIn(['property-viewing', 'consultation', 'meeting', 'call', 'video-call']).withMessage('Invalid appointment type'),
  body('scheduledDate').isISO8601().withMessage('Valid scheduled date is required'),
  body('duration').optional().isInt({ min: 15, max: 480 }).withMessage('Duration must be between 15 and 480 minutes'),
  body('purpose').trim().isLength({ min: 5 }).withMessage('Purpose must be at least 5 characters'),
  body('property').optional().isMongoId().withMessage('Valid property ID is required'),
  body('location.type').optional().isIn(['office', 'property', 'virtual', 'client-location']),
  body('location.address').optional().isString(),
  body('location.meetingLink').optional().isURL()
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

    const appointmentData = req.body;

    // Check for conflicts
    const conflicts = await Appointment.checkConflicts(
      appointmentData.agent,
      new Date(appointmentData.scheduledDate),
      appointmentData.duration || 60
    );

    if (conflicts.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Appointment conflicts with existing appointment',
        data: { conflicts }
      });
    }

    const appointment = new Appointment(appointmentData);
    await appointment.save();

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`New appointment created: ${appointment.type} for ${appointment.client.name}`);

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Create appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating appointment'
    });
  }
});

// @route   PUT /api/appointments/:id
// @desc    Update appointment
// @access  Private (Agent/Admin)
router.put('/:id', [
  body('scheduledDate').optional().isISO8601(),
  body('duration').optional().isInt({ min: 15, max: 480 }),
  body('purpose').optional().trim().isLength({ min: 5 }),
  body('notes').optional().isString(),
  body('location.type').optional().isIn(['office', 'property', 'virtual', 'client-location']),
  body('location.address').optional().isString(),
  body('location.meetingLink').optional().isURL()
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

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Update appointment fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        if (key.includes('.')) {
          // Handle nested fields
          const keys = key.split('.');
          let obj = appointment;
          for (let i = 0; i < keys.length - 1; i++) {
            if (!obj[keys[i]]) obj[keys[i]] = {};
            obj = obj[keys[i]];
          }
          obj[keys[keys.length - 1]] = req.body[key];
        } else {
          appointment[key] = req.body[key];
        }
      }
    });

    await appointment.save();

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`Appointment updated: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment updated successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Update appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating appointment'
    });
  }
});

// @route   PUT /api/appointments/:id/confirm
// @desc    Confirm appointment
// @access  Private (Agent/Admin)
router.put('/:id/confirm', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    await appointment.confirm();

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`Appointment confirmed: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment confirmed successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Confirm appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while confirming appointment'
    });
  }
});

// @route   PUT /api/appointments/:id/cancel
// @desc    Cancel appointment
// @access  Private (Agent/Admin)
router.put('/:id/cancel', [
  body('reason').trim().isLength({ min: 5 }).withMessage('Cancellation reason is required')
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

    const { reason } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    await appointment.cancel(reason, req.user?.id);

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`Appointment cancelled: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Cancel appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling appointment'
    });
  }
});

// @route   PUT /api/appointments/:id/reschedule
// @desc    Reschedule appointment
// @access  Private (Agent/Admin)
router.put('/:id/reschedule', [
  body('newDate').isISO8601().withMessage('Valid new date is required'),
  body('reason').optional().isString()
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

    const { newDate, reason } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    await appointment.reschedule(new Date(newDate), reason, req.user?.id);

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`Appointment rescheduled: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment rescheduled successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Reschedule appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while rescheduling appointment'
    });
  }
});

// @route   PUT /api/appointments/:id/complete
// @desc    Mark appointment as completed
// @access  Private (Agent/Admin)
router.put('/:id/complete', [
  body('outcome').isIn(['interested', 'not-interested', 'follow-up-required', 'deal-closed', 'no-decision']).withMessage('Invalid outcome'),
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

    const { outcome, notes } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    await appointment.complete(outcome, notes);

    await appointment.populate('property', 'title location price images');
    await appointment.populate('agent', 'name email phone profile.avatar');

    logger.info(`Appointment completed: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment completed successfully',
      data: { appointment }
    });

  } catch (error) {
    logger.error('Complete appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while completing appointment'
    });
  }
});

// @route   DELETE /api/appointments/:id
// @desc    Delete appointment
// @access  Private (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    await Appointment.findByIdAndDelete(req.params.id);

    logger.info(`Appointment deleted: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment deleted successfully'
    });

  } catch (error) {
    logger.error('Delete appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting appointment'
    });
  }
});

module.exports = router;
