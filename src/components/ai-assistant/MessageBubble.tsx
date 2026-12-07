"use client";

import { cn } from "@/lib/utils";

type MessageBubbleProps = {
  message: string;
  isUser: boolean;
  className?: string;
};

// Utility to escape HTML entities to prevent XSS
function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (char) => {
    const escapeMap: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return escapeMap[char];
  });
}

// Utility to sanitize and validate URLs
function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    // Only allow http, https, and relative URLs
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || !parsed.protocol;
  } catch {
    return false;
  }
}

export function MessageBubble({ message, isUser, className }: MessageBubbleProps) {
  // Sanitize message to prevent XSS
  const safeMessage = escapeHtml(message);

  return (
    <div
      className={cn(
        "max-w-[calc(100%-48px)] break-word overflow-wrap-anywhere",
        isUser
          ? "ml-auto bg-accent text-accent-fg"
          : "bg-surface border border-border",
        className
      )}
    >
      <div className="whitespace-pre-line text-sm prose prose-sm">
        {renderMessageWithLinks(safeMessage)}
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

    // Validate URL to prevent javascript: URLs and other dangerous schemes
    const url = match[2];
    const displayText = escapeHtml(match[1]);

    if (isValidUrl(url)) {
      parts.push(
        <a
          key={`link-${match.index}`}
          href={url}
          className="text-accent underline hover:text-accent/80"
          onClick={(e: React.MouseEvent) => {
            // Additional safety: prevent navigation for invalid URLs
            if (!isValidUrl(url)) {
              e.preventDefault();
            }
          }}
          target="_blank"
          rel="noopener noreferrer"
        >
          {displayText}
        </a>
      );
    } else {
      // Render as plain text if URL is invalid
      parts.push(
        <span key={`link-${match.index}`}>[{displayText}](invalid-url)</span>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < message.length) {
    parts.push(<span key="remaining">{message.slice(lastIndex)}</span>);
  }

  return parts.length > 0 ? parts : message;
}