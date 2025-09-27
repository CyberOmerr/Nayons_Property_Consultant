const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Property = require('../models/Property');
const { logger } = require('../utils/logger');

const router = express.Router();

// @route   GET /api/properties
// @desc    Get all properties with filtering and pagination
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('type').optional().isIn(['house', 'apartment', 'villa', 'plot', 'commercial', 'office', 'shop']),
  query('status').optional().isIn(['for-sale', 'for-rent', 'sold', 'rented']),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('minArea').optional().isFloat({ min: 0 }),
  query('maxArea').optional().isFloat({ min: 0 }),
  query('bedrooms').optional().isInt({ min: 0 }),
  query('bathrooms').optional().isInt({ min: 0 }),
  query('city').optional().isString(),
  query('featured').optional().isBoolean(),
  query('verified').optional().isBoolean(),
  query('search').optional().isString()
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
      limit = 12,
      type,
      status,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      bedrooms,
      bathrooms,
      city,
      featured,
      verified,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = {};

    if (type) filter.type = type;
    if (status) filter.status = status;
    if (featured !== undefined) filter.featured = featured === 'true';
    if (verified !== undefined) filter.verified = verified === 'true';
    if (city) filter['location.city'] = new RegExp(city, 'i');

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Area range filter
    if (minArea || maxArea) {
      filter['specifications.area'] = {};
      if (minArea) filter['specifications.area'].$gte = parseFloat(minArea);
      if (maxArea) filter['specifications.area'].$lte = parseFloat(maxArea);
    }

    // Bedrooms filter
    if (bedrooms) filter['specifications.bedrooms'] = parseInt(bedrooms);

    // Bathrooms filter
    if (bathrooms) filter['specifications.bathrooms'] = parseInt(bathrooms);

    // Search filter
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { 'location.address': new RegExp(search, 'i') },
        { 'location.city': new RegExp(search, 'i') }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const properties = await Property.find(filter)
      .populate('agent', 'name email phone profile.avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Property.countDocuments(filter);

    res.json({
      success: true,
      data: {
        properties,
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
    logger.error('Get properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching properties'
    });
  }
});

// @route   GET /api/properties/featured
// @desc    Get featured properties
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({ featured: true, verified: true })
      .populate('agent', 'name email phone profile.avatar')
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      data: { properties }
    });

  } catch (error) {
    logger.error('Get featured properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching featured properties'
    });
  }
});

// @route   GET /api/properties/:id
// @desc    Get single property by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone profile.avatar profile.bio')
      .populate('inquiries', 'client.name client.email status createdAt');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Increment view count
    await property.incrementViews();

    res.json({
      success: true,
      data: { property }
    });

  } catch (error) {
    logger.error('Get property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching property'
    });
  }
});

// @route   POST /api/properties
// @desc    Create new property
// @access  Private (Agent/Admin)
router.post('/', [
  body('title').trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('type').isIn(['house', 'apartment', 'villa', 'plot', 'commercial', 'office', 'shop']).withMessage('Invalid property type'),
  body('status').optional().isIn(['for-sale', 'for-rent', 'sold', 'rented']),
  body('location.address').trim().notEmpty().withMessage('Address is required'),
  body('location.city').optional().isString(),
  body('specifications.area').isFloat({ min: 0 }).withMessage('Area must be a positive number'),
  body('specifications.areaUnit').isIn(['sqft', 'sqm', 'marla', 'kanal']).withMessage('Invalid area unit'),
  body('agent').isMongoId().withMessage('Valid agent ID is required')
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

    const propertyData = req.body;
    propertyData.agent = req.body.agent; // This should come from authenticated user

    const property = new Property(propertyData);
    await property.save();

    await property.populate('agent', 'name email phone profile.avatar');

    logger.info(`New property created: ${property.title}`);

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: { property }
    });

  } catch (error) {
    logger.error('Create property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating property'
    });
  }
});

// @route   PUT /api/properties/:id
// @desc    Update property
// @access  Private (Agent/Admin)
router.put('/:id', [
  body('title').optional().trim().isLength({ min: 5 }),
  body('description').optional().trim().isLength({ min: 20 }),
  body('price').optional().isFloat({ min: 0 }),
  body('type').optional().isIn(['house', 'apartment', 'villa', 'plot', 'commercial', 'office', 'shop']),
  body('status').optional().isIn(['for-sale', 'for-rent', 'sold', 'rented'])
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

    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Update property
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        property[key] = req.body[key];
      }
    });

    await property.save();
    await property.populate('agent', 'name email phone profile.avatar');

    logger.info(`Property updated: ${property.title}`);

    res.json({
      success: true,
      message: 'Property updated successfully',
      data: { property }
    });

  } catch (error) {
    logger.error('Update property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating property'
    });
  }
});

// @route   DELETE /api/properties/:id
// @desc    Delete property
// @access  Private (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    await Property.findByIdAndDelete(req.params.id);

    logger.info(`Property deleted: ${property.title}`);

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });

  } catch (error) {
    logger.error('Delete property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting property'
    });
  }
});

// @route   GET /api/properties/stats/overview
// @desc    Get property statistics
// @access  Private (Admin/Agent)
router.get('/stats/overview', async (req, res) => {
  try {
    const stats = await Property.aggregate([
      {
        $group: {
          _id: null,
          totalProperties: { $sum: 1 },
          totalViews: { $sum: '$views' },
          averagePrice: { $avg: '$price' },
          featuredProperties: {
            $sum: { $cond: ['$featured', 1, 0] }
          },
          verifiedProperties: {
            $sum: { $cond: ['$verified', 1, 0] }
          }
        }
      }
    ]);

    const typeStats = await Property.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    const statusStats = await Property.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: stats[0] || {
          totalProperties: 0,
          totalViews: 0,
          averagePrice: 0,
          featuredProperties: 0,
          verifiedProperties: 0
        },
        byType: typeStats,
        byStatus: statusStats
      }
    });

  } catch (error) {
    logger.error('Get property stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching property statistics'
    });
  }
});

module.exports = router;
