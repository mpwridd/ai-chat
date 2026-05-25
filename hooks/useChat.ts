'use client';

import { useState, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import { Conversation, Message } from '@/lib/types';
import { useLocalStorage } from './useTheme';

export function useChat() {
  const [conversations, setConversations] = useLocalStorage<Conversation[]>('chat-conversations', []);
  const [activeId, setActiveId] = useState<string | null>(conversations[0]?.id || null);
  const [isLoading, setIsLoading] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeId);
  const messages = activeConversation?.messages || [];

  const newConversation = useCallback(() => {
    const conv: Conversation = {
      id: uuid(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
  }, [setConversations]);

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) {
      setActiveId(null);
    }
  }, [activeId, setConversations]);

  const sendMessage = useCallback(async (content: string) => {
    if (!activeId) {
      newConversation();
    }

    const userMessage: Message = { role: 'user', content };
    const assistantMessage: Message = { role: 'assistant', content: '' };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === activeId) {
          const title = c.messages.length === 0 ? content.slice(0, 50) : c.title;
          return { ...c, title, messages: [...c.messages, userMessage, assistantMessage] };
        }
        return c;
      })
    );

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Failed to get response');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter((line) => line.startsWith('data: '));

        for (const line of lines) {
          const data = line.slice(6);
          if (data === '[DONE]') break;

          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content || '';
            accumulated += delta;

            setConversations((prev) =>
              prev.map((c) => {
                if (c.id === activeId) {
                  const msgs = [...c.messages];
                  msgs[msgs.length - 1] = { role: 'assistant', content: accumulated };
                  return { ...c, messages: msgs };
                }
                return c;
              })
            );
          } catch {}
        }
      }
    } catch (error) {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === activeId) {
            const msgs = [...c.messages];
            msgs[msgs.length - 1] = {
              role: 'assistant',
              content: 'Sorry, something went wrong. Please try again.',
            };
            return { ...c, messages: msgs };
          }
          return c;
        })
      );
    } finally {
      setIsLoading(false);
    }
  }, [activeId, messages, newConversation, setConversations]);

  return {
    conversations,
    activeId,
    messages,
    isLoading,
    setActiveId,
    newConversation,
    deleteConversation,
    sendMessage,
  };
}
