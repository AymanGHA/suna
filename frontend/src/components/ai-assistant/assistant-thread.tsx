'use client';

import React, { useRef, useEffect } from 'react';
import { Bot, User, CircleDashed } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
  tools?: {
    name: string;
    status: 'running' | 'completed' | 'error';
    output?: string;
  }[];
}

export interface AssistantThreadProps {
  messages: Message[];
  isLoading?: boolean;
  className?: string;
  autoScroll?: boolean;
}

export const AssistantThread: React.FC<AssistantThreadProps> = ({
  messages,
  isLoading = false,
  className,
  autoScroll = true,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (autoScroll) {
      scrollToBottom();
    }
  }, [messages, autoScroll]);

  const renderMessageContent = (message: Message) => {
    if (message.isTyping) {
      return (
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]" />
            <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.15s]" />
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
          </div>
          <span className="text-sm text-muted-foreground">
            Assistant is typing...
          </span>
        </div>
      );
    }

    return (
      <div className="prose prose-sm dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          className="text-sm leading-relaxed"
        >
          {message.content}
        </ReactMarkdown>
      </div>
    );
  };

  const renderTools = (tools: Message['tools']) => {
    if (!tools || tools.length === 0) return null;

    return (
      <div className="mt-3 space-y-2">
        {tools.map((tool, index) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <Badge
              variant={
                tool.status === 'completed'
                  ? 'default'
                  : tool.status === 'error'
                    ? 'destructive'
                    : 'secondary'
              }
              className="text-xs"
            >
              {tool.status === 'running' && (
                <CircleDashed className="w-3 h-3 mr-1 animate-spin" />
              )}
              {tool.name}
            </Badge>
            {tool.output && (
              <span className="text-muted-foreground truncate max-w-xs">
                {tool.output}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  };

  const MessageAvatar = ({ type }: { type: Message['type'] }) => {
    if (type === 'user') {
      return (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      );
    }

    return (
      <Avatar className="h-8 w-8">
        <AvatarFallback>
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
    );
  };

  if (messages.length === 0 && !isLoading) {
    return (
      <div className={cn('flex-1 flex items-center justify-center', className)}>
        <div className="text-center text-muted-foreground">
          <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">Start a conversation</p>
          <p className="text-sm">
            Send a message to begin chatting with the AI assistant.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className={cn(
        'flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border hover:scrollbar-thumb-border/80',
        className,
      )}
    >
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-3',
              message.type === 'user' ? 'justify-end' : 'justify-start',
            )}
          >
            {message.type !== 'user' && <MessageAvatar type={message.type} />}

            <div
              className={cn(
                'max-w-[70%] space-y-2',
                message.type === 'user' && 'flex flex-col items-end',
              )}
            >
              <Card
                className={cn(
                  'p-4',
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted/50',
                )}
              >
                {renderMessageContent(message)}
                {renderTools(message.tools)}
              </Card>

              <div
                className={cn(
                  'text-xs text-muted-foreground',
                  message.type === 'user' ? 'text-right' : 'text-left',
                )}
              >
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>

            {message.type === 'user' && <MessageAvatar type={message.type} />}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <MessageAvatar type="assistant" />
            <div className="max-w-[70%] space-y-2">
              <Card className="p-4 bg-muted/50">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </Card>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
