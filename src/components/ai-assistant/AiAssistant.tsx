"use client";

import { useState, useRef, useEffect } from "react";
import { MessageBubble } from "./MessageBubble";
import { getAssistantResponse, isCareerQuery, getCareerResponse } from "@/lib/assistant";
import { Send, XIcon, ChevronDown } from "lucide-react";
import { useAiAssistant } from "./AiAssistantProvider";

type Message = {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
};

type AnimatingMessages = Record<string, boolean>;

// Starter prompts for the assistant
const starterPrompts = [
  "What makes your design approach unique?",
  "Can I email you?",
  "Tell me about your SCM case study"
];

const MAX_INPUT_LENGTH = 500;

export function AiAssistant() {
  const { open, onOpenChange } = useAiAssistant();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animatingMessages, setAnimatingMessages] = useState<AnimatingMessages>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when dialog opens
  useEffect(() => {
    if (open) {
      // Reset messages when opening fresh
      setMessages([]);
      setInputValue("");
      setAnimatingMessages({});
      setIsSubmitting(false);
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

    // Prevent rapid repeated submissions
    if (isSubmitting) return;

    // Enforce maximum input length
    const truncatedContent = content.length > MAX_INPUT_LENGTH
      ? content.slice(0, MAX_INPUT_LENGTH)
      : content;

    setIsSubmitting(true);

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: truncatedContent,
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Mark as animating
    setAnimatingMessages(prev => ({ ...prev, [`user-${Date.now()}`]: true }));

    // Generate response
    setIsTyping(true);
    setTimeout(() => {
      let response: string;

      // Check for career-related queries
      if (isCareerQuery(truncatedContent)) {
        response = getCareerResponse();
      } else {
        response = getAssistantResponse(truncatedContent);
      }

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        content: response,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setAnimatingMessages(prev => ({ ...prev, [`assistant-${Date.now()}`]: true }));
      setIsTyping(false);
      setIsSubmitting(false);

      // Clean up animation classes after transition completes
      setTimeout(() => {
        setAnimatingMessages(prev => {
          const newAnim = { ...prev };
          delete newAnim[`user-${Date.now() - 1}`];
          delete newAnim[`assistant-${Date.now() - 1}`];
          return newAnim;
        });
      }, 300);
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
    <>
      {/* Overlay backdrop - always mounted with smooth transition */}
      <div
        className={`fixed inset-0 bg-black/20 z-40 pointer-events-none ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0'} transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]`}
        onClick={() => onOpenChange(false)}
        aria-label="Close assistant"
      />

      {/* Right-docked panel - always mounted with smooth slide transition */}
      <div
        className={`fixed inset-y-0 right-0 z-50 border-l border-border bg-bg flex flex-col justify-between sm:w-80 lg:w-96 transform ${open ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        {/* Asterisk positioned outside top-left */}
        <div className="hidden lg:block absolute -left-3 top-3 w-4 h-4 text-accent pointer-events-none">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M8 0L8.7 5.8H15L9.3 8.7L8 13.4L6.7 8.7H0.3L4.3 5.8L8 0Z" fill="currentColor" />
          </svg>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <span className="text-sm font-medium text-text">ShreyLLM</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {}}
              className="w-8 h-8 flex items-center justify-center text-text hover:text-accent transition-colors"
              aria-label="Reset conversation"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => onOpenChange(false)}
              className="w-8 h-8 flex items-center justify-center text-text hover:text-accent transition-colors"
              aria-label="Close"
            >
              <XIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Messages area - scrollable */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.length === 0 && open && (
            <>
              {/* Welcome state */}
              <div className="pb-4">
                <h2 className="text-lg font-normal text-text">What would you like to know?</h2>
              </div>

              {/* Starter prompts */}
              <div className="space-y-2">
                {starterPrompts.map((prompt, idx) => {
                  const msgId = `prompt-${idx}`;
                  return (
                    <button
                      key={idx}
                      onClick={() => handlePromptSelect(prompt)}
                      className={`w-full text-left px-3 py-2 text-sm border border-border bg-surface hover:bg-surface-raised flex items-center gap-2 opacity-0 translate-y-1 ${open && 'transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
                      style={{ transitionDelay: `${idx * 50}ms` }}
                    >
                      <span className="text-accent">↳</span>
                      {prompt}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {messages.map((message) => {
            const msgId = message.id;
            return (
              <MessageBubble
                key={message.id}
                message={message.content}
                isUser={message.isUser}
                className={animatingMessages[msgId] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}
              />
            );
          })}

          {isTyping && (
            <div className="flex items-center space-x-1 text-xs text-text-muted">
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-60"></span>
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-40"></span>
              <span className="w-2 h-2 bg-text-muted rounded-full opacity-80"></span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <form onSubmit={handleSubmit} className="flex gap-2 p-4 border-t border-border">
          <input
            ref={inputRef}
            type="text"
            inputMode="text"
            maxLength={MAX_INPUT_LENGTH}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Shreyash..."
            disabled={isSubmitting || isTyping}
            aria-disabled={isSubmitting || isTyping}
            className="flex-1 rounded border border-border bg-surface px-3 py-1 text-sm text-ink placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isSubmitting || isTyping}
            className="px-3 py-1 text-sm font-medium text-accent-fg bg-accent border border-accent rounded-full hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            aria-label="Send"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </>
  );
}