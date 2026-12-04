# AI Assistant Widget Design Doc

> **Inspiration:** RacheLLM on rachelchen.tech

## Intent

Build an interactive AI assistant widget that answers questions about Shrey's portfolio,
UI/UX process, background, and projects. Recruiters should be able to quickly learn
about the designer's work through conversational queries.

## Goals

- Allow recruiters to ask questions about the portfolio content
- Train the assistant on real portfolio data (homepage bio, About page, Fun/Notes pages, SCM case study)
- Follow DESIGN.md aesthetic strictly
- Provide 3-4 starter prompt chips for discovery
- Integrate with navbar and/or floating trigger

## Non-goals

- Full ChatGPT-like experience
- Real-time AI model (use static responses for privacy/consistency)
- Voice input
- Multi-turn complex conversations

## Constraints

From DESIGN.md:

| Property | Value |
|----------|-------|
| Primary font | Libre Baskerville (display), Inter (body) |
| Primary accent | `#E65F2E` (warm orange) |
| Canvas surface | `#FFFFFF` (light theme) |
| Dark surface | `#130D0B` |
| Border radius | `0px` sharp corners (except pill buttons) |
| Pill radius | `9999px` |
| Drop shadows | Zero - use color blocking only |
| Typography scale | Negative tracking on heading, 1.25 line-height on display |
| Touch targets | Minimum 24px height, 12px spacing |

## Architecture

The assistant uses a **static RAG-like approach**:

1. **Static knowledge base**: Portfolio content stored as JSON in `src/lib/portfolio-data.ts`
2. **Simple keyword matching**: Query matching against portfolio sections
3. **Predefined answers**: Responses based on matched content
4. **No external API calls**: Fully self-contained, privacy-first

## File Structure

```
src/
├── lib/
│   ├── portfolio-data.ts      # Portfolio content as structured data
│   └── assistant.ts           # Simple query matching logic
├── components/
│   ├── ai-assistant/
│   │   ├── AiAssistant.tsx    # Main dialog component
│   │   ├── PromptChips.tsx    # Starter prompt chips
│   │   └── MessageBubble.tsx  # Chat message display
└── app/
    └── (modified page.tsx)    # Add floating trigger

src/styles/
└── ai-assistant.css           # Custom styles following DESIGN.md
```

## Starter Prompts

1. "Tell me about your SCM case study"
2. "What is your design process?"
3. "Are you open to product design roles?"
4. "How would you describe your design philosophy?"

## UI Design

### Floating Trigger Button (Pill)

Positioned bottom-right of viewport:
- **Class**: `btn-primary` or custom pill style
- **Size**: 56px × 56px (meets touch target minimum)
- **Position**: `fixed bottom-6 right-6 z-40`
- **Icon**: Assistant/Message icon (use Lucide `MessageCircle` or similar)

### Drawer Panel

- Width: 384px (w-96) on desktop
- Full width minus spacing on mobile
- Sharp `0px` corners
- Background: `--surface` (#FFFFFF light, #130D0B dark)
- Border: `1px solid var(--border)`
- No drop shadows
- Entrance: Fade + slide from right

### Message Display

- Each message in a bubble
- User messages: right-aligned, accent background
- Assistant messages: left-aligned, surface background
- Consistent padding: `12px` (spacing.sm)
- Rounded corners per bubble style

## Implementation Plan

See separate plan document with detailed tasks.

## Risks

1. **No AI model**: Responses must feel intelligent yet are keyword-based
2. **Privacy**: No external API calls, all data stays in repo
3. **Maintainability**: Adding new content requires updating JSON