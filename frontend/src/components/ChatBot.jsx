// src/components/ChatBot.jsx
import React, { useState, useEffect, useRef } from "react";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";
import { BsRobot } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import chatbotData from "../data.json";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Show welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([
          {
            type: "bot",
            text: "Hi! I'm Lisa, your AI shopping assistant. How can I help you today? 👋",
            time: new Date().toLocaleTimeString(),
          },
        ]);
      }, 500);
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Find best matching answer
  const findAnswer = (userQuestion) => {
    const question = userQuestion.toLowerCase().trim();

    // Check greetings first
    const greetingMatch = chatbotData.greetings[0].keywords.some((keyword) =>
      question.includes(keyword)
    );
    if (greetingMatch) {
      const responses = chatbotData.greetings[0].responses;
      return responses[Math.floor(Math.random() * responses.length)];
    }

    // Check questions with scoring system
    let bestMatch = null;
    let highestScore = 0;

    chatbotData.questions.forEach((item) => {
      let score = 0;

      item.keywords.forEach((keyword) => {
        if (question.includes(keyword.toLowerCase())) {
          score += keyword.length; // Longer keyword matches get higher score
        }
      });

      // Exact question match gets bonus
      if (question === item.question.toLowerCase()) {
        score += 50;
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    });

    if (bestMatch && highestScore > 0) {
      return bestMatch.answer;
    }

    // Return random fallback response
    const fallbacks = chatbotData.fallback;
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  };

  // Send message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      type: "user",
      text: inputMessage,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse = findAnswer(inputMessage);
      const botMessage = {
        type: "bot",
        text: botResponse,
        time: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 1000); // Random delay for natural feel
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Quick suggestions
  const suggestions = [
    "How do I place an order?",
    "What is the delivery time?",
    "How can I track my order?",
    "What payment methods do you accept?",
  ];

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-pink-500 text-white p-4 rounded-full shadow-lg hover:bg-pink-600 transition duration-300 animate-bounce"
        >
          <IoChatbubbleEllipses className="text-2xl" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <BsRobot className="text-2xl" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Lisa</h3>
                <p className="text-xs text-pink-100">AI Assistant • Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-pink-200 transition"
            >
              <IoClose className="text-2xl" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                } animate-fadeIn`}
              >
                {msg.type === "bot" && (
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                    <BsRobot className="text-pink-500 text-sm" />
                  </div>
                )}

                <div
                  className={`max-w-[75%] ${
                    msg.type === "user"
                      ? "bg-pink-500 text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl"
                      : "bg-white text-gray-800 rounded-tr-xl rounded-tl-xl rounded-br-xl shadow-sm"
                  } p-3`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.type === "user" ? "text-pink-100" : "text-gray-400"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>

                {msg.type === "user" && (
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center ml-2 flex-shrink-0">
                    <FaUserCircle className="text-gray-500 text-sm" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-fadeIn">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-2">
                  <BsRobot className="text-pink-500 text-sm" />
                </div>
                <div className="bg-white rounded-tr-xl rounded-tl-xl rounded-br-xl shadow-sm p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 bg-white border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs bg-pink-50 text-pink-600 px-3 py-1.5 rounded-full hover:bg-pink-100 transition border border-pink-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 p-2.5 border border-gray-300 rounded-full focus:outline-none focus:border-pink-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className={`p-2.5 rounded-full transition ${
                  inputMessage.trim()
                    ? "bg-pink-500 text-white hover:bg-pink-600"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <IoSend className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;