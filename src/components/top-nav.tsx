"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Work", href: "/" },
  { name: "AI Builds", href: "/fun" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/case-studies" },
  { name: "Resume", href: "/about" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Brand Mark: SC monogram logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-text"
            aria-hidden="true"
          >
            <path
              d="M8 24C6 18 4 12 8 8C12 4 16 6 24 12C28 18 30 24 24 28"
              stroke="currentColor"
              stroke-width="2"
            />
            <circle cx="24" cy="16" r="2" fill="#E65F2E" />
          </svg>
          <span className="text-[20px] font-display tracking-tight">Shreyash Chavan</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-[15px] leading-none font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-ink hover:text-accent"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
