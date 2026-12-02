import Link from "next/link";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex space-x-6">
            <Link
              href="/case-studies"
              className="hover:text-foreground transition-colors"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="hover:text-foreground transition-colors"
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