import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="mx-auto py-8 px-4 md:px-6 max-w-3xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Badge variant="default" className="h-2 w-2 p-0 rounded-full" />
            <span>12 Online</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <Link
              href="/case-studies"
              className="hover:text-accent transition-colors"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="hover:text-accent transition-colors"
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