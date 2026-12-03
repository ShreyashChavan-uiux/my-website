"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./theme-provider";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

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
      className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {theme === "dark" ? <Sun size={size} /> : <Moon size={size} />}
    </button>
  );
}

export function SidebarNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-48 fixed top-0 left-0 h-screen flex-col justify-between p-10 border-r border-border">
        <div className="space-y-12">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-foreground hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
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
                    "text-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 group",
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="relative inline-block">
                    {item.name}
                    <span
                      className={cn(
                        "absolute bottom-[-2px] left-0 w-full h-0.5 bg-accent transform scale-x-0 transition-transform duration-150 ease-out",
                        isActive ? "scale-x-100" : "group-hover:scale-x-100"
                      )}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <ThemeToggle size={18} />
      </aside>

      {/* Mobile floating dock */}
      <div className="md:hidden">
        {/* Menu button */}
        {!mobileOpen && (
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full w-12 h-12 bg-background border border-border shadow-lg glass hover:shadow-xl focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 flex items-center justify-center"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        )}

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-background/80 backdrop-blur-sm cursor-pointer z-40"
                onClick={() => setMobileOpen(false)}
              />

              {/* Menu content */}
              <motion.div
                ref={mobileMenuRef}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-16 left-0 right-0 bottom-16 z-50 bg-background border border-border rounded-lg mx-4 py-8 shadow-xl glass"
              >
                <div className="flex flex-col space-y-4 px-6">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "text-lg transition-colors focus-visible:ring-2 focus-visible:ring-accent py-2",
                          isActive
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                  <div className="pt-4 border-t border-border">
                    <ThemeToggle size={20} />
                  </div>
                </div>
              </motion.div>

              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="fixed top-6 right-6 z-50 rounded-full w-8 h-8 bg-background border border-border glass hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent flex items-center justify-center"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}