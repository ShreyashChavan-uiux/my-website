"use client";

import { cn } from "@/lib/utils";

type PromptChipsProps = {
  prompts: string[];
  onSelect: (prompt: string) => void;
};

export function PromptChips({ prompts, onSelect }: PromptChipsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {prompts.map((prompt, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(prompt)}
          className={cn(
            // Per DESIGN.md: pill-shaped button (9999px radius), no shadows
            "px-3 py-1 text-xs font-medium",
            "bg-surface border border-border",
            "text-ink rounded-full",
            "hover:bg-surface-raised transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
            "whitespace-nowrap"
          )}
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}