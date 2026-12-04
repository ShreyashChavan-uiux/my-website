"use client";

import { cn } from "@/lib/utils";

type MessageBubbleProps = {
  message: string;
  isUser: boolean;
  className?: string;
};

export function MessageBubble({ message, isUser, className }: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "max-w-[calc(100%-48px)] transition-message opacity-0 translate-y-1",
        isUser
          ? "ml-auto bg-accent text-accent-fg"
          : "bg-surface border border-border",
        className
      )}
    >
      <div className="whitespace-pre-line text-sm prose prose-sm">
        {renderMessageWithLinks(message)}
      </div>
    </div>
  );
}

function renderMessageWithLinks(message: string): React.ReactNode {
  // Match markdown-style links [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  let match;
  while ((match = linkRegex.exec(message)) !== null) {
    // Add text before link
    if (match.index > lastIndex) {
      parts.push(
        <span key={`text-${match.index}`}>{message.slice(lastIndex, match.index)}</span>
      );
    }

    // Add the link
    parts.push(
      <a
        key={`link-${match.index}`}
        href={match[2]}
        className="text-accent underline hover:text-accent/80"
      >
        {match[1]}
      </a>
    );

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < message.length) {
    parts.push(<span key="remaining">{message.slice(lastIndex)}</span>);
  }

  return parts.length > 0 ? parts : message;
}