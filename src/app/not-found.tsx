import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const actionButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-accent",
        outline:
          "border border-border bg-background text-foreground hover:bg-muted hover:text-accent focus-visible:ring-accent",
      },
      size: {
        default: "h-8 px-4 py-2",
        sm: "h-7 px-3 text-sm",
        lg: "h-10 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "lg",
    },
  }
);

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 flex flex-col items-center justify-center py-16 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground font-display mb-6">
          404
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back
          to where you belong.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className={actionButtonVariants({ variant: "default" })}
          >
            Home
          </Link>
          <Link
            href="/case-studies"
            className={actionButtonVariants({ variant: "outline" })}
          >
            Case Studies
          </Link>
        </div>
      </main>
    </div>
  );
}