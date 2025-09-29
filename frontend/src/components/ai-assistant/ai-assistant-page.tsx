'use client';

import React, { useState, useCallback } from 'react';
import { AssistantChatInput } from './assistant-chat-input';
import { AssistantThread, Message } from './assistant-thread';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Bot, Zap, Settings, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AIAssistantPageProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export const AIAssistantPage: React.FC<AIAssistantPageProps> = ({
  className,
  title = 'AI Assistant',
  subtitle = 'Your intelligent coding companion',
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response (in real implementation, this would call your AI service)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `I understand you're asking about: "${content}"\n\nThis is a design mockup of the AI assistant interface. In a real implementation, this would connect to your AI service to provide intelligent responses, code suggestions, and assistance with your development tasks.\n\n**Key features this interface supports:**\n- Markdown rendering for rich text responses\n- Tool usage display with status indicators\n- File attachment support\n- Voice input capabilities\n- Real-time typing indicators`,
        timestamp: new Date(),
        tools: [
          {
            name: 'code_analyzer',
            status: 'completed',
            output: 'Analysis complete',
          },
          {
            name: 'documentation_search',
            status: 'completed',
            output: 'Found 3 relevant docs',
          },
        ],
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 2000);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return (
    <div className={cn('flex flex-col h-screen bg-background', className)}>
      {/* Header */}
      <Card className="rounded-none border-b border-t-0 border-l-0 border-r-0 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{title}</h1>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="hidden sm:flex">
              <Zap className="w-3 h-3 mr-1" />
              GPT-4
            </Badge>
            <Button variant="ghost" size="sm" onClick={clearChat}>
              Clear
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Thread */}
        <AssistantThread
          messages={messages}
          isLoading={isLoading}
          className="flex-1"
        />

        {/* Separator */}
        <Separator />

        {/* Input area */}
        <div className="p-4 bg-background">
          <AssistantChatInput
            onSubmit={handleSubmit}
            loading={isLoading}
            placeholder="Ask me anything about coding, documentation, or your project..."
          />
        </div>
      </div>
    </div>
  );
};
