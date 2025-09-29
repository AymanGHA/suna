# AI Assistant Components

This directory contains the design components for the AI Assistant interface, built using the same packages and structure as the main Suna project.

## Components

### `AssistantChatInput`

A chat input component with the following features:

- Auto-resizing textarea
- File attachment support (design only)
- Voice recording capability (design only)
- Loading states
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

### `AssistantThread`

A thread view component that displays:

- User and assistant messages
- Tool usage indicators with status badges
- Markdown rendering for rich content
- Typing indicators
- Auto-scroll functionality
- Empty state when no messages

### `AIAssistantPage`

The main page component that combines:

- Header with assistant branding and controls
- Thread display area
- Chat input section
- Responsive layout

## Technologies Used

This component set leverages the existing Suna project packages:

- **Next.js 15** - React framework
- **Tailwind CSS 4** - Styling
- **Radix UI** - Headless components
- **Lucide React** - Icons
- **React Markdown** - Markdown rendering
- **Framer Motion** - Animations (available for future use)

## Usage

```tsx
import { AIAssistantPage } from '@/components/ai-assistant';

export default function MyPage() {
  return (
    <AIAssistantPage title="Custom Assistant" subtitle="Your AI companion" />
  );
}
```

Or use individual components:

```tsx
import { AssistantChatInput, AssistantThread } from '@/components/ai-assistant';

// Custom implementation
function CustomAssistant() {
  const [messages, setMessages] = useState([]);

  return (
    <div className="h-screen flex flex-col">
      <AssistantThread messages={messages} />
      <AssistantChatInput onSubmit={handleSubmit} />
    </div>
  );
}
```

## Demo

Visit `/ai-assistant-demo` to see the components in action.

## Design Features

- **Consistent with Suna UI**: Uses the same design system and components
- **Responsive**: Works on desktop and mobile devices
- **Accessible**: Built on Radix UI primitives for accessibility
- **Extensible**: Easy to customize and extend functionality
- **Type-safe**: Full TypeScript support

## Future Integration

These components are designed to be easily integrated with:

- Supabase for real-time messaging
- Your AI/LLM service for responses
- File upload systems
- Voice recognition APIs
- Tool execution frameworks

The interface is purely presentational and ready for backend integration.
