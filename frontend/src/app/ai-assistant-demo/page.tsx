import { AIAssistant } from '@/components/ai-assistant';

export default function AIAssistantDemo() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">AI Assistant Demo</h1>
          <p className="text-muted-foreground">
            A non-functional design showcase of the AI assistant interface
          </p>
        </div>
        
        <AIAssistant
          placeholder="Ask the AI assistant anything..."
          title="AI Assistant Chat"
          maxHeight="70vh"
          showHeader={true}
          autoFocus={true}
        />
      </div>
    </div>
  );
}