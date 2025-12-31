
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useAppState } from '../context/AppStateContext';
import { getGeminiResponse } from '../services/geminiService';
import { Button } from './common/Button';
import { Input } from './common/Input';
import { LoadingSpinner } from './common/LoadingSpinner';
import { Textarea } from './common/Textarea';

interface AIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ isOpen, onClose }) => {
  const { chatMessages, addChatMessage, clearChatMessages } = useAppState();
  const [currentMessage, setCurrentMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, scrollToBottom]);

  const handleSendMessage = useCallback(async () => {
    if (!currentMessage.trim()) return;

    const userMessage = { id: Date.now().toString(), text: currentMessage, sender: 'user' as const, timestamp: new Date() };
    addChatMessage(userMessage);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const aiResponseText = await getGeminiResponse(currentMessage);
      const aiMessage = { id: Date.now().toString() + '-ai', text: aiResponseText, sender: 'gemini' as const, timestamp: new Date() };
      addChatMessage(aiMessage);
    } catch (error) {
      console.error('Failed to get Gemini response:', error);
      const errorMessage = { id: Date.now().toString() + '-error', text: 'Error: Could not get a response from the AI.', sender: 'gemini' as const, timestamp: new Date() };
      addChatMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [currentMessage, addChatMessage]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }, [handleSendMessage]);

  return (
    <div
      className={`fixed bottom-0 right-0 h-4/5 w-full md:w-96 bg-white rounded-tl-lg shadow-2xl transition-transform duration-300 ease-in-out z-50
                  ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex flex-col h-full">
        {/* Chatbot Header */}
        <div className="bg-gradient-to-r from-blue-700 to-teal-500 text-white p-4 rounded-tl-lg flex items-center justify-between">
          <h3 className="text-xl font-semibold">AI Student Assistant</h3>
          <div className="flex space-x-2">
            <Button
              onClick={clearChatMessages}
              className="bg-blue-600 hover:bg-blue-800 text-white p-1 rounded-full w-8 h-8 flex items-center justify-center text-sm"
              aria-label="Clear Chat"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 000-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clipRule="evenodd"></path></svg>
            </Button>
            <Button
              onClick={onClose}
              className="bg-blue-600 hover:bg-red-700 text-white p-1 rounded-full w-8 h-8 flex items-center justify-center"
              aria-label="Close Chatbot"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </Button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50 custom-scrollbar">
          {chatMessages.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <p>Hello! How can I assist you today?</p>
            </div>
          ) : (
            chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-lg shadow-md break-words
                              ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <span className="block text-xs text-opacity-75 mt-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[75%] px-4 py-2 rounded-lg bg-gray-200 text-gray-800 shadow-md rounded-bl-none">
                <LoadingSpinner />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t border-gray-200 flex items-end">
          <Textarea
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message..."
            rows={1}
            className="flex-grow resize-none mr-2 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 max-h-24"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition duration-200"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l.488-.048a1 1 0 00.95-.69L10 11.414l5.342 5.342a1 1 0 001.066.027l4.11-1.352a1 1 0 00-.97-1.492L10.894 2.553z"></path></svg>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
