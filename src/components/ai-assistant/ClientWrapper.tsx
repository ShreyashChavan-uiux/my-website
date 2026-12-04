"use client";

import { AiAssistantProvider } from "./AiAssistantProvider";
import { AssistantTrigger } from "./AssistantTrigger";
import { AiAssistant } from "./AiAssistant";

export function AiAssistantClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AiAssistantProvider>
      {children}
      <AssistantTrigger />
      <AiAssistant />
    </AiAssistantProvider>
  );
}