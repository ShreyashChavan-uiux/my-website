"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="fixed bottom-6 left-6 z-40 border border-border bg-surface px-3 py-1.5 text-xs text-text inline-flex items-center gap-2 cursor-pointer"
        aria-label="Theme toggle"
        disabled
      >
        <span className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
        <span className="w-10 text-text-muted">Theme</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-40 border border-border bg-surface hover:border-accent px-3 py-1.5 text-xs font-[twkLausanne,Arial,sans-serif] leading-[1.5] text-text inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer rounded-none"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <Sun className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
      )}
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}