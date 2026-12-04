# AI Assistant Widget Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive AI assistant widget for recruiters to ask questions about the portfolio

**Architecture:** Static keyword-matching system with no external AI dependencies, using shadcn/ui components styled per DESIGN.md

**Tech Stack:** React 19, Next.js 16, Tailwind CSS 4, shadcn/ui, Lucide React icons

**Spec:** docs/superpowers/specs/2026-12-04-ai-assistant-widget-design.md

## Global Constraints

- **Typography:** Libre Baskerville for headings (28px+), Inter for body text
- **Colors:** Primary `#E65F2E`, Canvas `#FFFFFF`, Ink `#32404F`, Surface `#F7F7F7`
- **Border radius:** `0px` sharp corners on panels, `9999px` on pill trigger
- **Shadows:** Zero drop shadows - use color blocking only
- **Padding:** `16px` (spacing.md) intra-component
- **Touch targets:** Minimum `24px` height, `12px` spacing between elements

## Review Focus

- Color contrast: muted text (`#7A838D` at 40% on `#FFFFFF`) must meet 4.5:1
- Mobile responsiveness: drawer must work on 375px viewport
- Designer name privacy: responses must match portfolio exactly
- No external data leakage: all responses generated from local JSON only

---

## Task 1: Create Portfolio Data Structure

**Files:**
- Create: `src/lib/portfolio-data.ts`

**Interfaces:**
- Consumes: Nothing (base data file)
- Produces: `PortfolioData` type, `portfolioContent` object

- [ ] **Step 1: Create the portfolio-data.ts file with structured content**

```typescript
// src/lib/portfolio-data.ts
export type Section = {
  title: string;
  content: string;
  type: 'bio' | 'experience' | 'caseStudy' | 'philosophy' | 'contact';
  keywords: string[];
};

export const portfolioContent: Section[] = [
  {
    title: 'Homepage Bio',
    content: 'Shreyash is a product designer...',
    type: 'bio',
    keywords: ['product designer', 'UI/UX', 'designer']
  },
  // ... more sections
];
```

- [ ] **Step 2: Export from index** (if lib has barrel exports)

- [ ] **Step 3: Commit**

---

## Task 2: Build Keyword Matching Assistant Logic

**Files:**
- Create: `src/lib/assistant.ts`

**Interfaces:**
- Consumes: `PortfolioData.Section[]`, user query string
- Produces: `getAssistantResponse(query: string): string`

- [ ] **Step 1: Write the matching function signature**

```typescript
export function getAssistantResponse(query: string): string {
  // Returns matched response or default
}
```

- [ ] **Step 2: Implement keyword matching logic**
- [ ] **Step 3: Add default responses for unmatched queries**
- [ ] **Step 4: Test with sample queries**
- [ ] **Step 5: Commit**

---

## Task 3: Create MessageBubble Component

**Files:**
- Create: `src/components/ai-assistant/MessageBubble.tsx`

**Interfaces:**
- Consumes: `{ message: string; isUser: boolean }`
- Produces: Styled message bubble component

- [ ] **Step 1: Create component with proper styling**
- [ ] **Step 2: Ensure dark mode support**
- [ ] **Step 3: Test rendering**
- [ ] **Step 4: Commit**

---

## Task 4: Create PromptChips Component

**Files:**
- Create: `src/components/ai-assistant/PromptChips.tsx`

**Interfaces:**
- Consumes: `prompts: string[]`, `onPromptSelect: (prompt: string) => void`
- Produces: Row of clickable prompt chips

- [ ] **Step 1: Create chip styling with DESIGN.md requirements**
- [ ] **Step 2: Implement prompt click handlers**
- [ ] **Step 3: Verify pill button styling**
- [ ] **Step 4: Commit**

---

## Task 5: Create AiAssistant Dialog Component

**Files:**
- Create: `src/components/ai-assistant/AiAssistant.tsx`

**Interfaces:**
- Consumes: `open: boolean`, `onOpenChange: (open: boolean) => void`
- Produces: Complete assistant dialog with drawer behavior

- [ ] **Step 1: Create dialog structure using @base-ui/react/dialog**
- [ ] **Step 2: Add message history state**
- [ ] **Step 3: Integrate PromptChips and MessageBubble**
- [ ] **Step 4: Add input form with submit handling**
- [ ] **Step 5: Style per DESIGN.md (sharp corners, no shadows)**
- [ ] **Step 6: Commit**

---

## Task 6: Add AiAssistantProvider Context

**Files:**
- Create: `src/components/ai-assistant/AiAssistantProvider.tsx`

**Interfaces:**
- Consumes: Children
- Produces: Context with assistant state and handlers

- [ ] **Step 1: Create context provider**
- [ ] **Step 2: Manage open state**
- [ ] **Step 3: Provide to children**
- [ ] **Step 4: Commit**

---

## Task 7: Create Floating Trigger Button

**Files:**
- Create: `src/components/ai-assistant/AssistantTrigger.tsx`

**Interfaces:**
- Consumes: None (reads from context)
- Produces: Floating pill button at bottom-right

- [ ] **Step 1: Create 56px pill button**
- [ ] **Step 2: Use `btn-primary` or custom accent style**
- [ ] **Step 3: Position fixed bottom-6 right-6**
- [ ] **Step 4: Add MessageCircle icon from Lucide**
- [ ] **Step 5: Commit**

---

## Task 8: Integrate into Homepage

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: None
- Produces: AiAssistantProvider wrapper, trigger visibility

- [ ] **Step 1: Import AiAssistantProvider and components**
- [ ] **Step 2: Wrap main content**
- [ ] **Step 3: Add trigger to page**
- [ ] **Step 4: Commit**

---

## Task 9: Update Navbar with Assistant Access

**Files:**
- Modify: `src/components/navbar.tsx`

**Interfaces:**
- Consumes: None
- Produces: Menu item for assistant access

- [ ] **Step 1: Add assistant menu item**
- [ ] **Step 2: Style as nav-link**
- [ ] **Step 3: Commit**

---

## Task 10: Run SLOPLINT and Fix Issues

**Files:**
- All modified/created files

**Interfaces:**
- Consumes: Lint output
- Produces: 0 FAILs

- [ ] **Step 1: Run sloplint check**
- [ ] **Step 2: Fix any FAIL issues**
- [ ] **Step 3: Verify clean lint**
- [ ] **Step 4: Commit fixes**

---

## Task 11: Final Verification and Documentation

- [ ] **Step 1: Run full build**
- [ ] **Step 2: Test in dev mode**
- [ ] **Step 3: Update memory with implementation notes**
- [ ] **Step 4: Create summary commit**