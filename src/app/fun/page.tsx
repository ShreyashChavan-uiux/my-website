import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal, Stagger } from "@/components/motion";
import { cva } from "class-variance-authority";

const footerLinkVariants = cva(
  "inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground glass transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "hover:bg-muted hover:text-accent",
      },
    },
  }
);

export default function FunPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <Stagger>
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 font-display">
              Fun
            </h1>
          </Reveal>

          <Reveal>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              A playground for design experiments, creative coding, and things I
              find interesting.
            </p>
          </Reveal>

          <Reveal>
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Upcoming Content</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Design experiments and prototypes</li>
                  <li>Creative coding projects</li>
                  <li>Design tools and workflows</li>
                </ul>
              </CardContent>
            </Card>
          </Reveal>

          <div className="mt-8">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/case-studies"
                className={footerLinkVariants()}
              >
                All Case Studies
              </Link>
              <Link
                href="/about"
                className={footerLinkVariants()}
              >
                About
              </Link>
            </div>
          </div>
        </Stagger>
      </main>
      <Footer />
    </div>
  );
}