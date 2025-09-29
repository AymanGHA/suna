'use client';

import React, { useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Message, MessageProps } from './message';
import { cn } from '@/lib/utils';
import { Loader2, ArrowDown, Trash2 } from 'lucide-react';

export interface ThreadProps {
  messages: MessageProps['message'][];
  loading?: boolean;
  className?: string;
  showHeader?: boolean;
  title?: string;
  onClearThread?: () => void;
  autoScroll?: boolean;
  maxHeight?: string;
  emptyStateMessage?: string;
}

export function Thread({
  messages = [],
  loading = false,
  className,
  showHeader = true,
  title = 'AI Assistant Chat',
  onClearThread,
  autoScroll = true,
  maxHeight = '600px',
  emptyStateMessage = 'Start a conversation with the AI assistant...',
}: ThreadProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = React.useState(false);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    const isNearBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < 100;
    setShowScrollButton(!isNearBottom && messages.length > 0);
  };

  useEffect(() => {
    if (autoScroll && messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, autoScroll]);

  const renderLoadingMessage = () => (
    <div className="flex gap-3">
      <div className="flex-shrink-0">
        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
          <Loader2 className="h-4 w-4 animate-spin" />
        </div>
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <div className="text-xs text-muted-foreground font-medium">
          AI Assistant
        </div>
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Thinking...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <span className="text-2xl">🤖</span>
      </div>
      <h3 className="text-lg font-semibold mb-2">Ready to chat!</h3>
      <p className="text-muted-foreground text-sm max-w-md">
        {emptyStateMessage}
      </p>
    </div>
  );

  return (
    <Card
      className={cn('flex flex-col', className)}
      style={{ height: maxHeight }}
    >
      {showHeader && (
        <CardHeader className="flex-shrink-0 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{title}</CardTitle>
              <Badge variant="secondary" className="text-xs">
                {messages.length} message{messages.length !== 1 ? 's' : ''}
              </Badge>
            </div>
            {messages.length > 0 && onClearThread && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearThread}
                className="text-muted-foreground hover:text-foreground"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </CardHeader>
      )}

      <CardContent className="flex-1 p-0 relative overflow-hidden">
        <ScrollArea
          ref={scrollAreaRef}
          className="h-full px-6 pb-6"
          onScrollCapture={handleScroll}
        >
          <div className="space-y-6 py-4">
            {messages.length === 0 && !loading ? (
              renderEmptyState()
            ) : (
              <>
                {messages.map((message, index) => (
                  <Message
                    key={message.id}
                    message={message}
                    showAvatar={true}
                    showTimestamp={true}
                  />
                ))}
                {loading && renderLoadingMessage()}
              </>
            )}
          </div>
          <div ref={bottomRef} />
        </ScrollArea>

        {/* Scroll to bottom button */}
        {showScrollButton && (
          <Button
            onClick={scrollToBottom}
            size="icon"
            className="absolute bottom-4 right-4 h-8 w-8 rounded-full shadow-lg z-10"
            variant="secondary"
          >
            <ArrowDown className="h-4 w-4" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
