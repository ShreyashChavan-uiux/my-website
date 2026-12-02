"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Work", href: "/" },
  { name: "Fun", href: "/fun" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-48 md:fixed md:top-0 md:left-0 md:h-screen flex flex-col justify-between p-6 md:p-10 border-b md:border-b-0 md:border-r border-border bg-background z-30">
      <div className="space-y-12">
        <div>
          <Link href="/" className="text-sm font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded py-1">
            Shreyash Chavan
          </Link>
        </div>

        <nav className="flex md:flex-col space-x-6 md:space-x-0 md:space-y-3 overflow-x-auto pb-2 md:pb-0">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors relative inline-block py-1 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded",
                  isActive
                    ? "text-accent font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <span className="hidden md:inline-block absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:flex items-center space-x-2 text-xs text-muted-foreground pt-6">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        <span>12 online</span>
      </div>
    </aside>
  );
}