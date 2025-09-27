'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMicrophone, FaMicrophoneSlash, FaPhone, FaTimes, FaVolumeUp } from 'react-icons/fa';

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [callStatus, setCallStatus] = useState('');
  const recognitionRef = useRef(null);

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(finalTranscript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (transcript.toLowerCase().includes('call') || transcript.toLowerCase().includes('phone')) {
          initiateCall();
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.start();
    } else {
      alert('Speech recognition is not supported in this browser.');
    }
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const initiateCall = () => {
    setIsCalling(true);
    setCallStatus('Connecting to our property consultant...');
    
    // Simulate call connection
    setTimeout(() => {
      setCallStatus('Call connected! You can now speak with our expert.');
    }, 2000);
  };

  const endCall = () => {
    setIsCalling(false);
    setCallStatus('');
    setTranscript('');
  };

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  const handleVoiceCommand = () => {
    if (isListening) {
      stopVoiceRecognition();
    } else {
      startVoiceRecognition();
    }
  };

  return (
    <>
      {/* Voice Assistant Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-green-500 rounded-full shadow-luxury flex items-center justify-center z-40 hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5 }}
      >
        <FaPhone className="text-white text-2xl" />
      </motion.button>

      {/* Voice Assistant Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-32 right-6 w-96 h-[400px] bg-white rounded-2xl shadow-luxury z-50 flex flex-col"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="bg-green-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <FaPhone className="text-green-500 text-sm" />
                </div>
                <div>
                  <h3 className="font-bold">Voice Assistant</h3>
                  <p className="text-xs opacity-80">Speak to our expert</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <FaTimes className="text-green-500 text-sm" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 flex flex-col items-center justify-center">
              {!isCalling ? (
                <>
                  <motion.div
                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
                    animate={isListening ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: isListening ? Infinity : 0 }}
                  >
                    <FaMicrophone className="text-green-500 text-3xl" />
                  </motion.div>

                  <h4 className="text-lg font-bold text-gray-800 mb-4 text-center">
                    {isListening ? 'Listening...' : 'Ready to Help'}
                  </h4>

                  <p className="text-gray-600 text-center mb-6 text-sm">
                    {isListening 
                      ? 'Speak your property needs or say "call" to connect with our expert'
                      : 'Click the microphone to start speaking or say "call" to connect directly'
                    }
                  </p>

                  {transcript && (
                    <div className="bg-gray-100 p-4 rounded-lg mb-4 w-full">
                      <p className="text-sm text-gray-700">
                        <strong>You said:</strong> {transcript}
                      </p>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <motion.button
                      onClick={handleVoiceCommand}
                      className={`px-6 py-3 rounded-full font-medium transition-colors ${
                        isListening 
                          ? 'bg-red-500 text-white hover:bg-red-600' 
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isListening ? (
                        <>
                          <FaMicrophoneSlash className="inline mr-2" />
                          Stop
                        </>
                      ) : (
                        <>
                          <FaMicrophone className="inline mr-2" />
                          Start Voice
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      onClick={initiateCall}
                      className="px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaPhone className="inline mr-2" />
                      Call Now
                    </motion.button>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500 mb-2">Quick Commands:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        "Show me properties"
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        "Call expert"
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        "Investment advice"
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <motion.div
                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <FaPhone className="text-green-500 text-3xl" />
                  </motion.div>

                  <h4 className="text-lg font-bold text-gray-800 mb-4 text-center">
                    Call in Progress
                  </h4>

                  <p className="text-gray-600 text-center mb-6 text-sm">
                    {callStatus}
                  </p>

                  <div className="flex space-x-4">
                    <motion.button
                      onClick={endCall}
                      className="px-6 py-3 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaTimes className="inline mr-2" />
                      End Call
                    </motion.button>

                    <motion.button
                      onClick={() => speak("Hello, how can I help you with your property needs today?")}
                      className="px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaVolumeUp className="inline mr-2" />
                      Test Audio
                    </motion.button>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                      Our expert is ready to help with your property needs
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;