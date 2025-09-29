'use client';

import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { Send, Loader2, Paperclip, Mic, MicOff } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface ChatInputHandles {
  focus: () => void;
  clear: () => void;
  getValue: () => string;
}

export interface ChatInputProps {
  onSubmit: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  autoFocus?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  showAttachments?: boolean;
  showVoice?: boolean;
}

export const ChatInput = forwardRef<ChatInputHandles, ChatInputProps>(
  (
    {
      onSubmit,
      placeholder = 'Type your message here...',
      disabled = false,
      loading = false,
      className,
      autoFocus = true,
      value: controlledValue,
      onChange: controlledOnChange,
      showAttachments = true,
      showVoice = true,
    },
    ref,
  ) => {
    const isControlled =
      controlledValue !== undefined && controlledOnChange !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const value = isControlled ? controlledValue : uncontrolledValue;

    useImperativeHandle(ref, () => ({
      focus: () => textareaRef.current?.focus(),
      clear: () => {
        if (isControlled) {
          controlledOnChange('');
        } else {
          setUncontrolledValue('');
        }
      },
      getValue: () => value,
    }));

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!value.trim() || disabled || loading) return;

      onSubmit(value.trim());

      if (!isControlled) {
        setUncontrolledValue('');
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      if (isControlled) {
        controlledOnChange(newValue);
      } else {
        setUncontrolledValue(newValue);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
    };

    const handleFileAttachment = () => {
      fileInputRef.current?.click();
    };

    const handleVoiceRecording = () => {
      setIsRecording(!isRecording);
      // Voice recording logic would go here
    };

    const adjustTextareaHeight = () => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
      }
    };

    React.useEffect(() => {
      adjustTextareaHeight();
    }, [value]);

    React.useEffect(() => {
      if (autoFocus && textareaRef.current) {
        textareaRef.current.focus();
      }
    }, [autoFocus]);

    return (
      <div className={cn('w-full max-w-4xl mx-auto', className)}>
        <Card className="shadow-sm border-border/50">
          <CardContent className="p-3">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex items-end gap-2">
                <div className="flex-1 relative">
                  <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={disabled || loading}
                    className={cn(
                      'w-full resize-none rounded-lg border border-input bg-background px-3 py-2',
                      'text-sm placeholder:text-muted-foreground',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                      'disabled:cursor-not-allowed disabled:opacity-50',
                      'min-h-[40px] max-h-[120px]',
                    )}
                    rows={1}
                  />
                </div>

                <div className="flex items-center gap-1">
                  {showAttachments && (
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleFileAttachment}
                        disabled={disabled || loading}
                        className="h-9 w-9"
                      >
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          // File handling logic would go here
                          console.log('Files selected:', e.target.files);
                        }}
                      />
                    </>
                  )}

                  {showVoice && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={handleVoiceRecording}
                      disabled={disabled || loading}
                      className={cn(
                        'h-9 w-9',
                        isRecording &&
                          'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400',
                      )}
                    >
                      {isRecording ? (
                        <MicOff className="h-4 w-4" />
                      ) : (
                        <Mic className="h-4 w-4" />
                      )}
                    </Button>
                  )}

                  <Button
                    type="submit"
                    size="icon"
                    disabled={!value.trim() || disabled || loading}
                    className="h-9 w-9"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  },
);

ChatInput.displayName = 'ChatInput';
