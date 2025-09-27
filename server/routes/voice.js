const express = require('express');
const multer = require('multer');
const { body, validationResult } = require('express-validator');
const aiService = require('../services/aiService');
const { logger } = require('../utils/logger');

const router = express.Router();

// Configure multer for audio file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 1
  },
  fileFilter: (req, file, cb) => {
    // Accept audio files only
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  }
});

/**
 * POST /api/voice
 * Process voice input: transcribe audio and get AI response
 */
router.post('/', 
  upload.single('audio'),
  [
    body('conversationHistory')
      .optional()
      .isArray()
      .withMessage('Conversation history must be an array')
  ],
  async (req, res, next) => {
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

      // Check if audio file was uploaded
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Audio file is required'
          }
        });
      }

      const { conversationHistory = [] } = req.body;
      const audioBuffer = req.file.buffer;

      // Log incoming request
      logger.info('Voice request received', {
        audioSize: audioBuffer.length,
        audioType: req.file.mimetype,
        conversationHistoryLength: conversationHistory.length,
        ip: req.ip
      });

      // Process voice input
      const response = await aiService.processVoiceInput(audioBuffer, conversationHistory);

      // Log successful response
      logger.info('Voice response sent successfully', {
        transcriptionLength: response.transcription?.length || 0,
        aiResponseLength: response.aiResponse?.length || 0,
        hasAudioResponse: !!response.audioResponse
      });

      // Send response
      res.json({
        success: true,
        data: response
      });

    } catch (error) {
      logger.error('Error in voice route:', {
        error: error.message,
        stack: error.stack
      });
      next(error);
    }
  }
);

/**
 * POST /api/voice/transcribe
 * Transcribe audio only (without AI response)
 */
router.post('/transcribe',
  upload.single('audio'),
  async (req, res, next) => {
    try {
      // Check if audio file was uploaded
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Audio file is required'
          }
        });
      }

      const audioBuffer = req.file.buffer;

      // Log incoming request
      logger.info('Transcription request received', {
        audioSize: audioBuffer.length,
        audioType: req.file.mimetype,
        ip: req.ip
      });

      // Transcribe audio
      const transcription = await aiService.transcribeAudio(audioBuffer);

      if (!transcription.success) {
        return res.status(500).json({
          success: false,
          error: {
            message: 'Transcription failed',
            details: transcription.error
          }
        });
      }

      // Log successful transcription
      logger.info('Transcription completed successfully', {
        transcriptionLength: transcription.text.length
      });

      // Send response
      res.json({
        success: true,
        data: {
          transcription: transcription.text,
          timestamp: new Date().toISOString()
        }
      });

    } catch (error) {
      logger.error('Error in transcription route:', {
        error: error.message,
        stack: error.stack
      });
      next(error);
    }
  }
);

/**
 * POST /api/voice/speech
 * Generate speech from text
 */
router.post('/speech', [
  body('text')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Text must be between 1 and 1000 characters')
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

    const { text } = req.body;

    // Log incoming request
    logger.info('Speech generation request received', {
      textLength: text.length,
      ip: req.ip
    });

    // Generate speech
    const speechResponse = await aiService.generateSpeech(text);

    if (!speechResponse.success) {
      return res.status(500).json({
        success: false,
        error: {
          message: 'Speech generation failed',
          details: speechResponse.error
        }
      });
    }

    // Log successful speech generation
    logger.info('Speech generation completed successfully', {
      audioSize: speechResponse.audio.length
    });

    // Send audio response
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': speechResponse.audio.length
    });
    res.send(speechResponse.audio);

  } catch (error) {
    logger.error('Error in speech route:', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
});

/**
 * GET /api/voice/health
 * Health check for voice service
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'voice',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    aiServiceAvailable: !!process.env.AI_API_KEY
  });
});

module.exports = router;

