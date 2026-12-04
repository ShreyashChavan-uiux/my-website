"use client";

import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog";
import { PromptChips } from "./PromptChips";
import { MessageBubble } from "./MessageBubble";
import { getAssistantResponse, isCareerQuery, getCareerResponse } from "@/lib/assistant";
import { starterPrompts } from "@/lib/portfolio-data";
import { Send, XIcon } from "lucide-react";

type AiAssistantProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type Message = {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
};

export function AiAssistant({ open, onOpenChange }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when dialog opens
  useEffect(() => {
    if (open) {
      // Reset messages when opening fresh
      setMessages([]);
      setInputValue("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (promptOrQuery?: string) => {
    const content = promptOrQuery || inputValue.trim();
    if (!content) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content,
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Generate response
    setIsTyping(true);
    setTimeout(() => {
      let response: string;

      // Check for career-related queries
      if (isCareerQuery(content)) {
        response = getCareerResponse();
      } else {
        response = getAssistantResponse(content);
      }

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        content: response,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 300); // Simulate typing delay
  };

  const handlePromptSelect = (prompt: string) => {
    handleSend(prompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-black/20" />
      <DialogContent
        className={
          "fixed z-50 mx-auto flex h-full w-[384px] max-w-[calc(100%-32px)] " +
          "flex-col gap-3 rounded-none border bg-popover p-4 shadow-none " +
          "sm:h-auto sm:max-w-sm sm:rounded-none"
        }
        showCloseButton={false}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-ink">
            Ask Shrey
          </h3>
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-full w-8 h-8 flex items-center justify-center bg-surface border border-border text-ink hover:bg-surface-raised transition-colors"
            aria-label="Close"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3">
          {messages.length === 0 && (
            <>
              <PromptChips prompts={starterPrompts} onSelect={handlePromptSelect} />
              <div className="text-xs text-text-muted text-center py-2">
                Or ask me anything about my work
              </div>
            </>
          )}

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.content}
              isUser={message.isUser}
            />
          ))}

          {isTyping && (
            <div className="flex items-center space-x-1 text-xs text-text-muted">
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-60"></span>
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-40"></span>
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-80"></span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about my design work..."
            className="flex-1 rounded border border-border bg-surface px-3 py-1 text-sm text-ink placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="px-3 py-1 text-sm font-medium text-accent-fg bg-accent border border-accent rounded-full hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}