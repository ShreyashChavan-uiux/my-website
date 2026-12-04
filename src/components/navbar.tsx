"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
];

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
            className="text-sm font-medium tracking-tight text-ink hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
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
                    "text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2",
                    isActive
                      ? "text-accent font-medium"
                      : "text-ink/40 hover:text-accent"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          className="btn-text w-full justify-start"
          aria-label="Toggle theme"
        >
          Theme
        </button>
      </aside>

      {/* Mobile floating dock */}
      <div className="md:hidden">
        {/* Menu button */}
        {!mobileOpen && (
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            style={{
              position: "fixed",
              bottom: "24px",
              right: "24px",
              zIndex: 9999,
              borderRadius: "9999px",
              width: "48px",
              height: "48px",
              backgroundColor: "var(--bg)",
              border: "1px solid var(--border)",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Menu className="w-5 h-5 text-text" />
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
                className="fixed inset-0 bg-bg/80 backdrop-blur-sm cursor-pointer z-40"
                onClick={() => setMobileOpen(false)}
              />

              {/* Menu content */}
              <motion.div
                ref={mobileMenuRef}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-16 left-0 right-0 bottom-16 z-50 bg-bg border border-border rounded-none mx-4 py-8 shadow-xl"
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
                          "text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring py-2",
                          isActive
                            ? "text-accent font-medium"
                            : "text-ink/40 hover:text-accent"
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                  <div className="pt-4 border-t border-border">
                    <button className="btn-text w-full justify-start" aria-label="Toggle theme">
                      Theme
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                style={{
                  position: "fixed",
                  top: "24px",
                  right: "24px",
                  zIndex: 9999,
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X className="w-4 h-4 text-text" />
              </button>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}