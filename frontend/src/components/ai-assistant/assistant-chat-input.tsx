'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Send, Bot, Paperclip, Mic, MicOff, Square } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export interface AssistantChatInputProps {
  onSubmit: (message: string) => void;
  placeholder?: string;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export const AssistantChatInput: React.FC<AssistantChatInputProps> = ({
  onSubmit,
  placeholder = 'Ask me anything...',
  loading = false,
  disabled = false,
  className,
}) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!message.trim() || loading || disabled) return;

      onSubmit(message);
      setMessage('');

      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    },
    [message, loading, disabled, onSubmit],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
    },
    [handleSubmit],
  );

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setMessage(e.target.value);

      // Auto-resize textarea
      const textarea = e.target;
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    },
    [],
  );

  const toggleRecording = useCallback(() => {
    setIsRecording((prev) => !prev);
    // Voice recording logic would go here
  }, []);

  const handleFileUpload = useCallback(() => {
    // File upload logic would go here
    console.log('File upload clicked');
  }, []);

  return (
    <Card className={cn('w-full max-w-4xl mx-auto', className)}>
      <CardContent className="p-3">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-end gap-2">
            {/* File attachment button */}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleFileUpload}
              disabled={disabled}
              className="flex-shrink-0 p-2 h-10 w-10"
            >
              <Paperclip className="h-4 w-4" />
            </Button>

            {/* Message input */}
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={message}
                onChange={handleTextChange}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                className="min-h-[40px] max-h-[120px] resize-none border-none shadow-none focus-visible:ring-0 bg-transparent"
                rows={1}
              />
            </div>

            {/* Voice recording button */}
            <Button
              type="button"
              variant={isRecording ? 'destructive' : 'ghost'}
              size="sm"
              onClick={toggleRecording}
              disabled={disabled}
              className="flex-shrink-0 p-2 h-10 w-10"
            >
              {isRecording ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </Button>

            {/* Submit button */}
            <Button
              type="submit"
              size="sm"
              disabled={!message.trim() || loading || disabled}
              className="flex-shrink-0 p-2 h-10 w-10"
            >
              {loading ? (
                <Square className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
