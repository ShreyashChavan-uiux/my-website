"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type AiAssistantContextValue = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const AiAssistantContext = createContext<AiAssistantContextValue | null>(null);

export function AiAssistantProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <AiAssistantContext.Provider value={{ open, onOpenChange: setOpen }}>
      {children}
    </AiAssistantContext.Provider>
  );
}

export function useAiAssistant() {
  const context = useContext(AiAssistantContext);
  if (!context) {
    throw new Error("useAiAssistant must be used within AiAssistantProvider");
  }
  return context;
}