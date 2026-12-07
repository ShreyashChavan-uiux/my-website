"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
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
          <span className="text-[20px] font-serif text-[#E65F2E] tracking-tight">SC</span>
          <span className="text-[20px] font-display tracking-tight">Shreyash Chavan</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 pr-36">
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
