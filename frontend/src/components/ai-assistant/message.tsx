'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, User, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { formatDistanceToNow } from 'date-fns';

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'error';
  thinking?: string;
  attachments?: string[];
}

export interface MessageProps {
  message: Message;
  showAvatar?: boolean;
  showTimestamp?: boolean;
  className?: string;
}

export function Message({
  message,
  showAvatar = true,
  showTimestamp = true,
  className,
}: MessageProps) {
  const [copied, setCopied] = React.useState(false);
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div
      className={cn(
        'flex gap-3 group',
        isUser && 'flex-row-reverse',
        className,
      )}
    >
      {/* Avatar */}
      {showAvatar && (
        <div className="flex-shrink-0">
          <Avatar className="h-8 w-8">
            <AvatarFallback
              className={cn(
                'text-xs font-medium',
                isUser && 'bg-primary text-primary-foreground',
                isAssistant && 'bg-muted',
              )}
            >
              {isUser ? (
                <User className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </AvatarFallback>
          </Avatar>
        </div>
      )}

      {/* Message Content */}
      <div
        className={cn(
          'flex flex-col gap-1 flex-1 max-w-[80%]',
          isUser && 'items-end',
        )}
      >
        {/* Message Header */}
        <div
          className={cn(
            'flex items-center gap-2 text-xs text-muted-foreground',
            isUser && 'flex-row-reverse',
          )}
        >
          <span className="font-medium">{isUser ? 'You' : 'AI Assistant'}</span>
          {showTimestamp && (
            <span>
              {formatDistanceToNow(message.timestamp, { addSuffix: true })}
            </span>
          )}
          {message.status && (
            <Badge
              variant={
                message.status === 'error'
                  ? 'destructive'
                  : message.status === 'sending'
                    ? 'secondary'
                    : 'default'
              }
              className="text-xs"
            >
              {message.status}
            </Badge>
          )}
        </div>

        {/* Thinking Process (if available) */}
        {message.thinking && isAssistant && (
          <Card className="bg-muted/50 border-dashed">
            <CardContent className="p-3">
              <div className="text-xs text-muted-foreground mb-1 font-medium">
                💭 Thinking...
              </div>
              <div className="text-sm text-muted-foreground italic">
                {message.thinking}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Message */}
        <Card
          className={cn(
            'relative group/message',
            isUser && 'bg-primary text-primary-foreground',
            isAssistant && 'bg-card',
          )}
        >
          <CardContent className="p-4">
            <div
              className={cn(
                'prose prose-sm max-w-none break-words',
                isUser && 'prose-invert',
                isAssistant && 'dark:prose-invert',
              )}
            >
              {isUser ? (
                <p className="m-0 whitespace-pre-wrap">{message.content}</p>
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  className="m-0"
                  components={{
                    p: ({ children }) => (
                      <p className="m-0 mb-2 last:mb-0">{children}</p>
                    ),
                    code: ({ children, className }) => (
                      <code
                        className={cn(
                          'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-medium',
                          className,
                        )}
                      >
                        {children}
                      </code>
                    ),
                    pre: ({ children }) => (
                      <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                        {children}
                      </pre>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              )}
            </div>

            {/* Copy Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className={cn(
                'absolute top-2 right-2 h-6 w-6 opacity-0 group-hover/message:opacity-100 transition-opacity',
                isUser &&
                  'text-primary-foreground hover:bg-primary-foreground/10',
              )}
            >
              {copied ? (
                <Check className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Attachments */}
        {message.attachments && message.attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {message.attachments.map((attachment, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                📎 {attachment}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
