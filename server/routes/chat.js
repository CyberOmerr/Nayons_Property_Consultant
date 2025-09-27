const express = require('express');
const { body, validationResult } = require('express-validator');
const aiService = require('../services/aiService');
const { logger } = require('../utils/logger');

const router = express.Router();

/**
 * POST /api/chat
 * Send a text message to the AI assistant
 */
router.post('/', [
  body('message')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message must be between 1 and 1000 characters'),
  body('conversationHistory')
    .optional()
    .isArray()
    .withMessage('Conversation history must be an array')
], async (req, res, next) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          details: errors.array()
        }
      });
    }

    const { message, conversationHistory = [] } = req.body;

    // Log incoming request
    logger.info('Chat request received', {
      messageLength: message.length,
      conversationHistoryLength: conversationHistory.length,
      ip: req.ip
    });

    // Get AI response
    const response = await aiService.sendTextMessage(message, conversationHistory);

    // Log successful response
    logger.info('Chat response sent successfully', {
      responseLength: response.message.length,
      model: response.model
    });

    // Send response
    res.json({
      success: true,
      data: response
    });

  } catch (error) {
    logger.error('Error in chat route:', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
});

/**
 * GET /api/chat/health
 * Health check for chat service
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'chat',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    aiServiceAvailable: !!process.env.AI_API_KEY
  });
});

module.exports = router;

