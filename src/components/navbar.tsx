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
      className="hidden lg:block fixed top-0 left-0 bottom-0 w-52 px-8 py-8 flex flex-col justify-between"
    >
      <a href="/" className="text-[15px] text-ink-45 hover:text-accent transition-colors">
        Shreyash Chavan
      </a>
      <nav className="flex flex-col gap-3">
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
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-accent"
                />
              )}
              {item.name}
            </Link>
          );
        })}
      </nav>
      <button
        onClick={toggle}
        className="text-[15px] text-ink-45 hover:text-accent transition-colors text-left"
      >
        {theme === "dark" ? "Light theme" : "Dark theme"}
      </button>
    </aside>
  );
}