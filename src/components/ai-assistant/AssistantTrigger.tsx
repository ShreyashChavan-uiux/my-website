"use client";

import { useAiAssistant } from "./AiAssistantProvider";

// 6-point asterisk/star SVG
const AsteriskIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 0L8.7 5.8H15L9.3 8.7L8 13.4L6.7 8.7H0.3L4.3 5.8L8 0Z" fill="currentColor" />
  </svg>
);

export function AssistantTrigger() {
  const { open, onOpenChange } = useAiAssistant();

  // Only show trigger when assistant is closed
  if (open) return null;

  return (
    <button
      onClick={() => onOpenChange(true)}
      className="fixed top-6 right-6 z-50 cursor-pointer flex flex-col items-end gap-1 bg-transparent border-0 p-0"
      aria-label="Open AI assistant"
    >
      <div className="flex items-center gap-1.5">
        <span className="w-3.5 h-3.5 text-accent">
          <AsteriskIcon />
        </span>
        <span className="text-sm font-normal text-text hover:text-accent transition-colors">
          ShreyLLM
        </span>
      </div>
      <span className="w-1.5 h-1.5 bg-accent" />
    </button>
  );
}