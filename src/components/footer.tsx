import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="mx-auto py-8 px-4 md:px-6 max-w-3xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div></div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <Link
              href="/case-studies"
              className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-all duration-150"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-all duration-150"
            >
              About
            </Link>
          </div>

          <div>
            © {CURRENT_YEAR} Shrey
          </div>
        </div>
      </div>
    </footer>
  );
}