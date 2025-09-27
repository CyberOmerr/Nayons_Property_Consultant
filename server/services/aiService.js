const axios = require('axios');
const { logger } = require('../utils/logger');

/**
 * AI Service for handling communication with AI models
 * Supports both text and voice interactions
 */
class AIService {
  constructor() {
    this.apiKey = process.env.AI_API_KEY;
    this.modelName = process.env.AI_MODEL_NAME || 'gpt-3.5-turbo';
    this.baseURL = process.env.AI_BASE_URL || 'https://api.openai.com/v1';
    
    if (!this.apiKey) {
      logger.warn('AI_API_KEY not found in environment variables');
    }
  }

  /**
   * Send text message to AI model and get response
   * @param {string} message - User's text message
   * @param {Array} conversationHistory - Previous conversation context
   * @returns {Promise<Object>} AI response
   */
  async sendTextMessage(message, conversationHistory = []) {
    try {
      if (!this.apiKey) {
        return this.getFallbackResponse(message);
      }

      const messages = [
        {
          role: 'system',
          content: `You are Sarah, an AI real estate assistant for Nayons Property Consultants. 
          You help clients find properties, provide pricing information, schedule viewings, and connect them with agents.
          Be professional, friendly, and knowledgeable about real estate in Pakistan.
          Keep responses concise but helpful.`
        },
        ...conversationHistory,
        { role: 'user', content: message }
      ];

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.modelName,
          messages,
          max_tokens: 500,
          temperature: 0.7,
          stream: false
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000 // 30 seconds timeout
        }
      );

      const aiResponse = response.data.choices[0].message.content;
      
      logger.info('AI text response generated successfully', {
        userMessage: message.substring(0, 100) + '...',
        responseLength: aiResponse.length
      });

      return {
        success: true,
        message: aiResponse,
        model: this.modelName,
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      logger.error('Error in AI text service:', {
        error: error.message,
        status: error.response?.status,
        userMessage: message.substring(0, 100) + '...'
      });

      // Return fallback response on error
      return this.getFallbackResponse(message);
    }
  }

  /**
   * Process voice input: transcribe audio and get AI response
   * @param {Buffer} audioBuffer - Audio file buffer
   * @param {Array} conversationHistory - Previous conversation context
   * @returns {Promise<Object>} Transcription and AI response
   */
  async processVoiceInput(audioBuffer, conversationHistory = []) {
    try {
      if (!this.apiKey) {
        return this.getFallbackVoiceResponse();
      }

      // First, transcribe the audio
      const transcription = await this.transcribeAudio(audioBuffer);
      
      if (!transcription.success) {
        throw new Error('Failed to transcribe audio');
      }

      // Then get AI response for the transcribed text
      const aiResponse = await this.sendTextMessage(transcription.text, conversationHistory);
      
      // Optionally generate speech from AI response
      const speechResponse = await this.generateSpeech(aiResponse.message);

      logger.info('Voice processing completed successfully', {
        transcriptionLength: transcription.text.length,
        responseLength: aiResponse.message.length
      });

      return {
        success: true,
        transcription: transcription.text,
        aiResponse: aiResponse.message,
        audioResponse: speechResponse.audio,
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      logger.error('Error in voice processing:', {
        error: error.message,
        audioSize: audioBuffer.length
      });

      return this.getFallbackVoiceResponse();
    }
  }

  /**
   * Transcribe audio using AI model
   * @param {Buffer} audioBuffer - Audio file buffer
   * @returns {Promise<Object>} Transcription result
   */
  async transcribeAudio(audioBuffer) {
    try {
      const formData = new FormData();
      formData.append('file', audioBuffer, {
        filename: 'audio.wav',
        contentType: 'audio/wav'
      });
      formData.append('model', 'whisper-1');

      const response = await axios.post(
        `${this.baseURL}/audio/transcriptions`,
        formData,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'multipart/form-data'
          },
          timeout: 30000
        }
      );

      return {
        success: true,
        text: response.data.text
      };

    } catch (error) {
      logger.error('Audio transcription failed:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Generate speech from text using AI model
   * @param {string} text - Text to convert to speech
   * @returns {Promise<Object>} Audio response
   */
  async generateSpeech(text) {
    try {
      const response = await axios.post(
        `${this.baseURL}/audio/speech`,
        {
          model: 'tts-1',
          input: text,
          voice: 'alloy',
          response_format: 'mp3'
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer',
          timeout: 30000
        }
      );

      return {
        success: true,
        audio: Buffer.from(response.data)
      };

    } catch (error) {
      logger.error('Speech generation failed:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Fallback response when AI service is unavailable
   * @param {string} message - User message
   * @returns {Object} Fallback response
   */
  getFallbackResponse(message) {
    const messageLower = message.toLowerCase();
    
    if (messageLower.includes('property') || messageLower.includes('house') || messageLower.includes('apartment')) {
      return {
        success: true,
        message: "I can help you find properties! What's your budget range and preferred location? I have access to listings from Zameen.com and other sources.",
        model: 'fallback',
        timestamp: new Date().toISOString()
      };
    } else if (messageLower.includes('price') || messageLower.includes('cost') || messageLower.includes('budget')) {
      return {
        success: true,
        message: "Properties in our database range from PKR 5M to PKR 500M. What's your budget range? I can show you the best options within your price range.",
        model: 'fallback',
        timestamp: new Date().toISOString()
      };
    } else if (messageLower.includes('location') || messageLower.includes('area')) {
      return {
        success: true,
        message: "We have properties in prime locations like DHA, Gulberg, Bahria Town, and more. Which area interests you?",
        model: 'fallback',
        timestamp: new Date().toISOString()
      };
    } else {
      return {
        success: true,
        message: "I'm here to help you find your perfect property! You can ask me about properties, prices, locations, or schedule viewings. What would you like to know?",
        model: 'fallback',
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Fallback voice response
   * @returns {Object} Fallback voice response
   */
  getFallbackVoiceResponse() {
    return {
      success: true,
      transcription: "I'm looking for a property",
      aiResponse: "I'd be happy to help you find a property! What type of property are you looking for and what's your budget range?",
      audioResponse: null,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = new AIService();

