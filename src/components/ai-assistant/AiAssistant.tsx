"use client";

import { useState, useRef, useEffect } from "react";
import { MessageBubble } from "./MessageBubble";
import { X, RotateCcw, Send } from "lucide-react";
import { useAiAssistant } from "./AiAssistantProvider";
import { starterPrompts } from "@/lib/portfolio-data";

type Message = {
  id: string;
  content: string;
  isUser: boolean;
};

const MAX_INPUT_LENGTH = 500;

export function AiAssistant() {
  const { open, onOpenChange } = useAiAssistant();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      setMessages([]);
      setInputValue("");
      setShowWelcome(true);
      setIsSubmitting(false);
      setIsStreaming(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  const handleReset = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setMessages([]);
    setShowWelcome(true);
    setIsStreaming(false);
    setIsSubmitting(false);
    setInputValue("");
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSend = async (promptOrQuery?: string) => {
    const content = promptOrQuery || inputValue.trim();
    if (!content || isSubmitting) return;

    const truncatedContent = content.length > MAX_INPUT_LENGTH
      ? content.slice(0, MAX_INPUT_LENGTH)
      : content;

    setShowWelcome(false);
    setIsSubmitting(true);
    setIsStreaming(true);

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: truncatedContent,
      isUser: true,
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessage: Message = {
      id: assistantMessageId,
      content: "",
      isUser: false,
    };
    setMessages(prev => [...prev, assistantMessage]);

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.isUser ? "user" : "assistant", content: m.content })),
        }),
        signal,
      });

      // Check if response is SSE stream (backend returns JSON error, not SSE)
      const contentType = response.headers.get("content-type");
      if (!contentType?.includes("text/event-stream") && !contentType?.includes("text/plain")) {
        // Non-streaming response (likely JSON error from backend)
        try {
          const errorData = await response.json();
          throw new Error(errorData.error || `API error: ${response.status}`);
        } catch {
          throw new Error(`API error: ${response.status}`);
        }
      }

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";
      let streamComplete = false;

      while (!streamComplete) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6).trim();
            if (data === "[DONE]") {
              streamComplete = true;
              break;
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed.content;
              if (content) {
                setMessages(prev => prev.map(m =>
                  m.id === assistantMessageId ? { ...m, content: m.content + content } : m
                ));
              }
            } catch {
              // Ignore parse errors (includes error events from OpenAI)
            }
          }
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setMessages(prev => prev.map(m =>
        m.id === assistantMessageId
          ? { ...m, content: error instanceof Error ? error.message : "Something went wrong. Please try again." }
          : m
      ));
    } finally {
      setIsStreaming(false);
      setIsSubmitting(false);
    }
  };

  const handlePromptSelect = (prompt: string) => {
    handleSend(prompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/20 z-40 pointer-events-none transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0"
        }`}
        onClick={() => onOpenChange(false)}
        aria-label="Close assistant"
      />

      <div
        className={`fixed inset-y-0 right-0 z-50 border-l border-border bg-bg flex flex-col sm:w-80 lg:w-96 transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <span className="text-[16px] font-[Arial] leading-none text-ink">✳ ShreyLLM</span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleReset}
              className="w-8 h-8 flex items-center justify-center text-text hover:text-accent transition-colors rounded-none"
              aria-label="Reset conversation"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => onOpenChange(false)}
              className="w-8 h-8 flex items-center justify-center text-text hover:text-accent transition-colors rounded-none"
              aria-label="Close"
              title="Close"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {showWelcome && messages.length === 0 && (
            <div className="flex flex-col items-start gap-4 w-full pb-8">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink">
                What would you like to know?
              </h2>
              <div className="space-y-2 w-full">
                {starterPrompts.slice(0, 3).map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptSelect(prompt)}
                    className="w-full text-left px-3 py-2 text-[15px] font-[twkLausanne,Arial,sans-serif] leading-[1.5] text-text border border-border bg-transparent hover:bg-surface transition-colors duration-150 flex items-center gap-2"
                  >
                    <span className="text-accent">↳</span>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.content}
              isUser={message.isUser}
              isStreaming={message.id === messages[messages.length - 1]?.id && !message.isUser && isStreaming}
            />
          ))}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2 p-4 border-t border-border">
          <input
            ref={inputRef}
            type="text"
            inputMode="text"
            maxLength={MAX_INPUT_LENGTH}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Shreyash's work..."
            disabled={isSubmitting || isStreaming}
            aria-disabled={isSubmitting || isStreaming}
            className="flex-1 bg-transparent border border-border px-3 py-2 text-[15px] font-[twkLausanne,Arial,sans-serif] leading-[1.5] text-ink placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed rounded-none"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isSubmitting || isStreaming}
            className="w-10 h-10 flex items-center justify-center text-accent-fg bg-accent border border-accent rounded-full hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-0 transition-all duration-150"
            aria-label="Send"
          >
            <Send className="w-5 h-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </>
  );
}