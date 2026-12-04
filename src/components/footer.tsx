import Link from "next/link";

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-transparent">
      <div className="max-w-[923px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 text-base text-ink">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/case-studies" className="link">
              Work
            </Link>
            <Link href="/case-studies" className="link">
              Case Studies
            </Link>
            <Link href="/fun" className="link">
              Fun
            </Link>
            <Link href="/notes" className="link">
              Notes
            </Link>
            <Link href="/about" className="link">
              About
            </Link>
          </div>

          <div>
            © {CURRENT_YEAR} Shreyash Chavan
          </div>
        </div>
      </div>
    </footer>
  );
}