"use client";

import { cn } from "@/lib/utils";

type MessageBubbleProps = {
  message: string;
  isUser: boolean;
  isStreaming?: boolean;
  className?: string;
};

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

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || !parsed.protocol;
  } catch {
    return false;
  }
}

export function MessageBubble({ message, isUser, isStreaming, className }: MessageBubbleProps) {
  const safeMessage = escapeHtml(message);

  return (
    <div
      className={cn(
        "max-w-[calc(100%-48px)] break-words overflow-wrap-anywhere",
        isUser
          ? "ml-auto bg-surface-raised text-ink"
          : "bg-surface border border-border",
        className
      )}
    >
      <div className="px-4 py-3 whitespace-pre-wrap text-[15px] font-[twkLausanne,Arial,sans-serif] leading-[1.5]">
        {renderMessageWithLinks(safeMessage)}
        {isStreaming && <span className="inline-block w-1 h-4 bg-accent animate-pulse ml-1 align-bottom" aria-hidden="true" />}
      </div>
    </div>
  );
}

function renderMessageWithLinks(message: string): React.ReactNode {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  let match;
  while ((match = linkRegex.exec(message)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`text-${match.index}`}>{message.slice(lastIndex, match.index)}</span>
      );
    }

    const url = match[2];
    const displayText = escapeHtml(match[1]);

    if (isValidUrl(url)) {
      parts.push(
        <a
          key={`link-${match.index}`}
          href={url}
          className="text-accent underline hover:text-accent/80"
          target="_blank"
          rel="noopener noreferrer"
        >
          {displayText}
        </a>
      );
    } else {
      parts.push(
        <span key={`link-${match.index}`}>[{displayText}](invalid-url)</span>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < message.length) {
    parts.push(<span key="remaining">{message.slice(lastIndex)}</span>);
  }

  return parts.length > 0 ? parts : message;
}