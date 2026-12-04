"use client";

import { MessageCircle } from "lucide-react";
import { useAiAssistant } from "./AiAssistantProvider";

export function AssistantTrigger() {
  const { open, onOpenChange } = useAiAssistant();

  return (
    <button
      onClick={() => onOpenChange(true)}
      className={
        "fixed bottom-6 right-6 z-40 " +
        "w-14 h-14 " +  // 56px touch target (14 × 4 = 56)
        "rounded-full " +
        "bg-accent text-accent-fg " +
        "border border-accent " +
        "shadow-none " +
        "hover:brightness-110 " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring " +
        "transition-colors duration-200"
      }
      aria-label="Ask Shrey"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}