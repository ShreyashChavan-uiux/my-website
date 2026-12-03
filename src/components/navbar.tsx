"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { motion } from "framer-motion";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
];

function ThemeToggle({ size }: { size: number }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-foreground/5"
    >
      {theme === "dark" ? <Sun size={size} /> : <Moon size={size} />}
    </button>
  );
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-48 fixed top-0 left-0 h-screen flex-col justify-between p-10 border-r border-border">
        <div className="space-y-12">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity"
          >
            Shreyash Chavan
          </Link>

          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                    isActive ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <ThemeToggle size={18} />
      </aside>

      {/* Mobile floating dock */}
      <motion.div
        className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <nav className="glass rounded-full px-5 py-2.5 flex items-center gap-4 shadow-lg">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-xs font-medium focus-visible:ring-2 focus-visible:ring-accent",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
          <ThemeToggle size={15} />
        </nav>
      </motion.div>
    </>
  );
}
