"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block col-span-2 col-start-1 lg:col-span-2 lg:col-start-1 relative pt-6">
      <div className="pointer-events-auto w-fit">
        <a
          href="/"
          className="text-[15px] text-ink-45 hover:text-accent transition-colors"
        >
          Shreyash Chavan
        </a>
      </div>
      <nav className="absolute top-[var(--content-start, 80px)] left-0 flex flex-col gap-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-[15px] leading-none transition-colors",
                isActive ? "text-accent font-medium" : "text-ink-45 hover:text-accent"
              )}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}