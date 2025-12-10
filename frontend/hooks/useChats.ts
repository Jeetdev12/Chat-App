import { useState, useCallback } from 'react';
import { Message, FAQ } from '@/types';
import { faqApi } from '@/lib/api';

interface UseChatReturn {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
}

export const useChat = (): UseChatReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = useCallback((message: Message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content,
      timestamp: new Date(),
    };
    addMessage(userMessage);

    setIsLoading(true);

    try {
      const results = await faqApi.search(content);

      if (results.length > 0) {
        const bestMatch = results[0];
        const botMessage: Message = {
          id: `bot-${Date.now()}`,
          type: 'bot',
          content: bestMatch.answer,
          timestamp: new Date(),
          relatedFaqs: results.slice(1, 4), // Include up to 3 related FAQs
        };
        addMessage(botMessage);

        if (results.length > 1) {
          const followUpMessage: Message = {
            id: `bot-followup-${Date.now()}`,
            type: 'bot',
            content: `I also found ${results.length - 1} other related answer(s). Would you like to know more?`,
            timestamp: new Date(),
          };
          addMessage(followUpMessage);
        }
      } else {
        const noResultsMessage: Message = {
          id: `bot-${Date.now()}`,
          type: 'bot',
          content: "I couldn't find a specific answer to that question. Try rephrasing or ask about general diet, nutrition, or healthy eating topics.",
          timestamp: new Date(),
        };
        addMessage(noResultsMessage);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: `bot-error-${Date.now()}`,
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, addMessage]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    clearChat,
  };
};