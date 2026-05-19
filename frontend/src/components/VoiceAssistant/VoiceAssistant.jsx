// src/components/VoiceAssistant/VoiceAssistant.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMicrophone, FaMicrophoneSlash, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { BsRobot } from 'react-icons/bs';
import { speakWithFemaleVoice, speakTextSimple, stopSpeaking, initFemaleVoice } from '../../utils/speechUtils';
import { getBestMatch, voiceCommands } from './VoiceCommands';
import chatbotData from '../../data.json'; // ✅ Import JSON directly
import './VoiceAssistant.css';

const VoiceAssistant = ({ onSearch, currentProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);
  const [useFallback, setUseFallback] = useState(false);
  const [fallbackText, setFallbackText] = useState('');
  const [voiceReady, setVoiceReady] = useState(false);
  
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Initialize female voice on mount
  useEffect(() => {
    const initVoice = async () => {
      try {
        await initFemaleVoice();
        setVoiceReady(true);
        console.log('✅ Female voice ready');
      } catch (err) {
        console.warn('Voice init failed, using default:', err);
        setVoiceReady(true); // Still set ready, will use default
      }
    };
    initVoice();
  }, []);

  // ✅ Speak with female voice helper
  const speak = async (text) => {
    if (isMuted) return;
    try {
      if (voiceReady) {
        await speakWithFemaleVoice(text);
      } else {
        speakTextSimple(text);
      }
    } catch (err) {
      console.error('Speak error:', err);
      speakTextSimple(text); // Fallback
    }
  };

  // ✅ Initialize Speech Recognition
  useEffect(() => {
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        console.warn('Speech recognition not supported');
        setUseFallback(true);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.lang = 'en-IN'; // Supports Hinglish too

      recognition.onresult = (event) => {
        const transcriptText = event.results[0][0].transcript;
        console.log('🎤 Recognized:', transcriptText);
        setTranscript(transcriptText);
        setError(null);
      };

      recognition.onerror = (event) => {
        console.error('Speech error:', event.error);
        
        if (event.error === 'network' || event.error === 'service-not-allowed') {
          setUseFallback(true);
          setError('Voice input switched to text mode. Type your command below.');
        } else if (event.error === 'not-allowed') {
          setError('Microphone blocked. Please allow access in browser settings.');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (err) {
      console.error('Init error:', err);
      setUseFallback(true);
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch (e) {}
      }
    };
  }, []);

  // ✅ Match user input with data.json
  const matchWithData = (userInput) => {
    const input = userInput.toLowerCase().trim();
    
    // Check greetings first
    if (chatbotData.greetings && chatbotData.greetings[0]) {
      const isGreeting = chatbotData.greetings[0].keywords.some(keyword =>
        input.includes(keyword.toLowerCase())
      );
      if (isGreeting) {
        const responses = chatbotData.greetings[0].responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }

    // Score-based matching with questions
    let bestMatch = null;
    let highestScore = 0;

    if (chatbotData.questions) {
      chatbotData.questions.forEach((item) => {
        let score = 0;

        item.keywords.forEach((keyword) => {
          if (input.includes(keyword.toLowerCase())) {
            score += keyword.length; // Longer matches get higher score
          }
        });

        // Bonus for exact question match
        if (item.question && input === item.question.toLowerCase()) {
          score += 50;
        }

        if (score > highestScore) {
          highestScore = score;
          bestMatch = item;
        }
      });
    }

    if (bestMatch && highestScore > 0) {
      return bestMatch.answer;
    }

    // Try voice commands
    const voiceMatch = getBestMatch(userInput);
    if (voiceMatch?.response) {
      return voiceMatch.response;
    }

    // Fallback responses
    if (chatbotData.fallback) {
      return chatbotData.fallback[Math.floor(Math.random() * chatbotData.fallback.length)];
    }

    return "I'm not sure about that. Try asking about products, orders, or delivery! 🛍️";
  };

  const startListening = () => {
    if (useFallback || !recognitionRef.current) {
      setError('Please type your command in the text box below.');
      return;
    }

    try {
      setError(null);
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    } catch (err) {
      console.error('Start error:', err);
      setUseFallback(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
    setIsListening(false);
  };

  // Add welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMsg = 'Hello! I\'m Lisa, your voice assistant. Ask me anything about shopping! 🎤';
      addMessage('bot', welcomeMsg);
      speak(welcomeMsg);
    }
  }, [isOpen]);

  const addMessage = (type, text) => {
    setMessages(prev => [...prev, { type, text, time: new Date().toLocaleTimeString() }]);
  };

  // ✅ Process user input (from voice or text)
  const processUserInput = useCallback(async (input) => {
    if (!input || !input.trim()) return;
    
    setProcessing(true);
    addMessage('user', input);

    try {
      // Match with data.json
      const response = matchWithData(input);
      
      // Check if it's a navigation/search command
      const matchedCommand = getBestMatch(input);
      
      if (matchedCommand?.action === 'navigate') {
        addMessage('bot', matchedCommand.response || 'Navigating...');
        await speak(matchedCommand.response || 'Navigating');
        setTimeout(() => navigate(matchedCommand.path), 1000);
      } else if (matchedCommand?.action === 'search') {
        const searchMsg = `Searching for ${matchedCommand.value || ''}`;
        addMessage('bot', searchMsg);
        await speak(searchMsg);
        if (onSearch && matchedCommand.value) onSearch(matchedCommand.value);
      } else {
        // Respond with matched answer
        addMessage('bot', response);
        await speak(response);
      }
    } catch (err) {
      console.error('Process error:', err);
      addMessage('bot', 'Sorry, something went wrong. Please try again.');
    }

    setProcessing(false);
  }, [isMuted, navigate, onSearch]);

  // Process transcript when voice recognition completes
  useEffect(() => {
    if (transcript && !isListening) {
      processUserInput(transcript);
    }
  }, [transcript, isListening, processUserInput]);

  const handleTextSubmit = (e) => {
    e?.preventDefault();
    if (fallbackText.trim()) {
      processUserInput(fallbackText);
      setFallbackText('');
    }
  };

  const handleToggle = () => {
    if (isOpen) {
      setMessages([]);
      stopListening();
      stopSpeaking();
    }
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-24 right-4 z-50">
      {/* Toggle Button */}
      <button
        onClick={handleToggle}
        className={`p-4 rounded-full shadow-lg transition duration-300 ${
          isOpen 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
            : 'bg-white text-pink-500 hover:bg-pink-50'
        }`}
        title="Voice Assistant - Lisa"
      >
        <BsRobot className="text-2xl" />
      </button>

      {isOpen && (
        <div className="absolute bottom-20 right-0 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${isListening ? 'bg-red-400 animate-pulse' : 'bg-white/20'}`}>
                  <FaMicrophone className="text-xl" />
                </div>
                <div>
                  <h3 className="font-bold">Lisa Assistant 🎤</h3>
                  <p className="text-xs text-purple-200">
                    {isListening ? '🎙️ Listening...' : processing ? '🤔 Thinking...' : 'Ask me anything!'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => { setIsMuted(!isMuted); stopSpeaking(); }}
                className="text-white hover:text-purple-200 transition"
              >
                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-20">
                <FaMicrophone className="text-4xl mx-auto mb-2" />
                <p className="text-sm">Click mic and speak, or type below</p>
                <p className="text-xs mt-1">Try: "What products do you sell?"</p>
              </div>
            )}
            
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-br-none'
                    : 'bg-white text-gray-800 rounded-bl-none shadow-sm'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-purple-100' : 'text-gray-400'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            
            {processing && (
              <div className="flex justify-start">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Text Input */}
          <div className="p-3 bg-white border-t border-gray-200">
            <form onSubmit={handleTextSubmit} className="flex gap-2">
              <input
                type="text"
                value={fallbackText}
                onChange={(e) => setFallbackText(e.target.value)}
                placeholder="Type your question here..."
                className="flex-1 p-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                disabled={!fallbackText.trim()}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition disabled:bg-gray-300 text-sm"
              >
                Send
              </button>
            </form>
          </div>

          {/* Controls */}
          <div className="px-4 pb-3 bg-white">
            {!useFallback && (
              <button
                onClick={isListening ? stopListening : startListening}
                className={`w-full py-2 rounded-xl font-semibold transition flex items-center justify-center gap-2 text-sm ${
                  isListening
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                }`}
              >
                {isListening ? (
                  <><FaMicrophoneSlash /> Stop Listening</>
                ) : (
                  <><FaMicrophone /> Speak Now 🎤</>
                )}
              </button>
            )}

            {/* Quick Commands */}
            <div className="flex flex-wrap gap-2 mt-2">
              {['What do you sell?', 'How to order?', 'Delivery time?', 'Payment methods?'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => processUserInput(cmd)}
                  className="text-xs bg-purple-50 text-purple-600 px-3 py-1.5 rounded-full hover:bg-purple-100 transition"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 bg-amber-50 border-t border-amber-200">
              <p className="text-xs text-amber-700">{error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VoiceAssistant;