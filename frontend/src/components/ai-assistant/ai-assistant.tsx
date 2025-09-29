'use client';

import React, { useState, useRef, useCallback } from 'react';
import { ChatInput, Thread, MessageType, ChatInputHandles } from '.';
import { cn } from '@/lib/utils';

export interface AIAssistantProps {
  className?: string;
  onMessage?: (message: string) => void;
  placeholder?: string;
  title?: string;
  maxHeight?: string;
  showHeader?: boolean;
  autoFocus?: boolean;
  disabled?: boolean;
}

export function AIAssistant({
  className,
  onMessage,
  placeholder = 'Ask me anything...',
  title = 'AI Assistant',
  maxHeight = '70vh',
  showHeader = true,
  autoFocus = true,
  disabled = false,
}: AIAssistantProps) {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [loading, setLoading] = useState(false);
  const chatInputRef = useRef<ChatInputHandles>(null);

  // Sample responses for demo purposes
  const sampleResponses = [
    "Hello! I'm an AI assistant. How can I help you today?",
    "That's an interesting question! Let me think about it...",
    "I'd be happy to help you with that. Here's what I think:",
    "Great question! Based on what you've asked, I would suggest:",
    "I understand what you're looking for. Here's my response:",
    "Thanks for asking! Here's some information that might be helpful:",
  ];

  const handleSubmit = useCallback(
    async (messageContent: string) => {
      if (!messageContent.trim() || loading) return;

      // Add user message
      const userMessage: MessageType = {
        id: `user-${Date.now()}`,
        content: messageContent,
        role: 'user',
        timestamp: new Date(),
        status: 'sent',
      };

      setMessages((prev) => [...prev, userMessage]);
      setLoading(true);

      // Call external handler if provided
      if (onMessage) {
        onMessage(messageContent);
      }

      // Simulate AI response (replace with actual API call)
      setTimeout(
        () => {
          const randomResponse =
            sampleResponses[Math.floor(Math.random() * sampleResponses.length)];

          const assistantMessage: MessageType = {
            id: `assistant-${Date.now()}`,
            content:
              randomResponse +
              '\\n\\nThis is a **design-only** demo of the AI assistant interface. In a real implementation, this would connect to an actual AI service.',
            role: 'assistant',
            timestamp: new Date(),
            status: 'sent',
            thinking:
              Math.random() > 0.7
                ? 'Let me process your request and provide the best possible response...'
                : undefined,
          };

          setMessages((prev) => [...prev, assistantMessage]);
          setLoading(false);
        },
        1000 + Math.random() * 2000,
      ); // Random delay between 1-3 seconds
    },
    [loading, onMessage],
  );

  const handleClearThread = useCallback(() => {
    setMessages([]);
    chatInputRef.current?.focus();
  }, []);

  const hasMessages = messages.length > 0;

  return (
    <div className={cn('flex flex-col gap-4 w-full', className)}>
      {/* Thread/Messages */}
      <Thread
        messages={messages}
        loading={loading}
        showHeader={showHeader}
        title={title}
        onClearThread={hasMessages ? handleClearThread : undefined}
        maxHeight={maxHeight}
        emptyStateMessage="Start a conversation with the AI assistant by typing a message below."
      />

      {/* Chat Input */}
      <ChatInput
        ref={chatInputRef}
        onSubmit={handleSubmit}
        placeholder={placeholder}
        disabled={disabled}
        loading={loading}
        autoFocus={autoFocus}
        showAttachments={true}
        showVoice={true}
      />
    </div>
  );
}
