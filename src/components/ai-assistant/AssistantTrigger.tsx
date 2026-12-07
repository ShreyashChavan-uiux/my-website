"use client";

import { useAiAssistant } from "./AiAssistantProvider";

const AsteriskIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 0L8.7 5.8H15L9.3 8.7L8 13.4L6.7 8.7H0.3L4.3 5.8L8 0Z" fill="currentColor" />
  </svg>
);

export function AssistantTrigger() {
  const { open, onOpenChange } = useAiAssistant();

  return (
    <button
      onClick={() => onOpenChange(true)}
      style={{
        position: "fixed",
        top: "24px",
        right: "28px",
        whiteSpace: "nowrap",
        zIndex: 9999,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "4px",
        background: "transparent",
        border: "none",
        padding: 0,
        opacity: open ? 0 : 1,
        pointerEvents: open ? "none" : "auto",
        transition: "opacity 200ms ease-[cubic-bezier(0.22,1,0.36,1)]",
      }}
      aria-label="Open AI assistant"
    >
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span style={{ width: "14px", height: "14px", color: "var(--accent)" }}>
          <AsteriskIcon />
        </span>
        <span style={{ fontSize: "14px", fontWeight: 400, color: "var(--text)" }}>
          ShreyLLM
        </span>
      </div>
      <span style={{ width: "6px", height: "6px", backgroundColor: "var(--accent)" }} />
    </button>
  );
}