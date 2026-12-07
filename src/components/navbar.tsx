"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 w-56 px-8 py-8 flex flex-col justify-between"
    >
      {/* Bespoke Brand Monogram + Name (Top-Left) */}
      <div className="flex items-center justify-center relative border border-border w-28 h-28">
        <svg className="w-7 h-7 text-text" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M8 24C6 18 4 12 8 8C12 4 16 6 24 12C28 18 30 24 24 28" stroke="currentColor" stroke-width="2" />
          <circle cx="24" cy="16" r="2" fill="#E65F2E" />
        </svg>
        <span className="ml-2 text-sm font-medium text-text">Shreyash Chavan</span>
      </div>
      <div className="mt-12">
        <nav className="flex flex-col gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 text-[15px] leading-none transition-colors",
                  isActive ? "text-accent font-medium" : "text-ink-45 hover:text-accent"
                )}
              >
                {isActive && (
                  <span className="inline-block w-2 h-2 rounded-none bg-[#E65F2E]" />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto">
        <button
          onClick={toggle}
          className="inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-surface hover:border-accent text-xs text-text transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <>
              <span className="w-3.5 h-3.5 text-[#E65F2E]">🌙</span>
              Light mode
            </>
          ) : (
            <>
              <span className="w-3.5 h-3.5 text-[#E65F2E]">☀️</span>
              Dark mode
            </>
          )}
        </button>
      </div>
    </aside>
  );
}