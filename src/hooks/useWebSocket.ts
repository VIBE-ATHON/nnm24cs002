import { useState, useEffect, useRef } from 'react';
import { Message } from '../types';

interface WebSocketHook {
  isConnected: boolean;
  sendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  messages: Message[];
  typingUsers: string[];
  setTyping: (isTyping: boolean) => void;
}

// Mock WebSocket implementation for demo purposes
export const useWebSocket = (chatId: string, userId: string): WebSocketHook => {
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Simulate WebSocket connection
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const sendMessage = (messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Date.now().toString(),
      timestamp: new Date(),
      isRead: false
    };

    setMessages(prev => [...prev, newMessage]);

    // Simulate receiving a response (for demo purposes)
    if (messageData.senderId === userId) {
      setTimeout(() => {
        const responseMessage: Message = {
          id: (Date.now() + 1).toString(),
          chatId: messageData.chatId,
          senderId: 'bot',
          content: getAutoResponse(messageData.content),
          type: 'text',
          timestamp: new Date(),
          isRead: false
        };
        setMessages(prev => [...prev, responseMessage]);
      }, 2000);
    }
  };

  const setTyping = (isTyping: boolean) => {
    if (isTyping) {
      setTypingUsers(prev => [...prev.filter(id => id !== userId), userId]);
      
      // Clear previous timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Set new timeout to remove typing indicator
      typingTimeoutRef.current = setTimeout(() => {
        setTypingUsers(prev => prev.filter(id => id !== userId));
      }, 3000);
    } else {
      setTypingUsers(prev => prev.filter(id => id !== userId));
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    }
  };

  return {
    isConnected,
    sendMessage,
    messages,
    typingUsers,
    setTyping
  };
};

// Simple auto-response generator for demo
const getAutoResponse = (message: string): string => {
  const responses = [
    "That sounds great! 👍",
    "I'm looking forward to it!",
    "Thanks for the information.",
    "Perfect, see you then!",
    "That works for me.",
    "Let me know if you need anything else.",
    "Awesome! Can't wait to learn from you.",
    "I'll prepare some materials for our session.",
    "Should we meet virtually or in person?",
    "What time works best for you?"
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};