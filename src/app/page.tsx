import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Stagger } from "@/components/motion";

export default function HomePage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <SidebarNav />

      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12">
        {/* Hero Section - Storytelling Layout */}
        <header className="pt-12 md:pt-16 pb-8 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-display text-foreground tracking-tight mb-8">
            Shreyash is a product designer.
          </h1>

          {/* Currently / Previously Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-8">
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-muted-foreground">Designing</h2>
              <p className="text-[15px] leading-relaxed text-foreground font-medium">
                @ <Link href="https://ramp.com" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-colors duration-150">Ramp</Link>
                <br />
                Mumbai, India
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-muted-foreground">Previously</h2>
              <p className="text-[15px] leading-relaxed text-foreground font-medium">
                Design @ <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-colors duration-150">Notion</Link>, engineered @ Bloomberg,
                designed @ 1Password, <Link href="/about" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-colors duration-150">and more</Link>.
              </p>
            </div>
          </div>

          {/* View Work CTA */}
          <div className="inline-block">
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-primary-foreground bg-primary border border-transparent rounded-lg hover:bg-primary/90 active:bg-primary/80 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-md transition-colors duration-150"
            >
              View My Work
            </Link>
          </div>
        </header>

        {/* Project Grid - Clean Layout */}
        <Stagger className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 max-w-4xl mx-auto">
          <Link
            href="/case-studies/scm"
            className="group block focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg"
          >
            <div className="border border-border bg-card rounded-lg p-6 glass">
              <h3 className="text-lg font-bold text-foreground font-display mb-2">
                SCM: Product Design Case Study
              </h3>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                A comprehensive redesign of the SCM (Source Control Management) project workflow.
              </p>
              <div className="text-xs text-muted-foreground/60">
                Product Design · 4 months
              </div>
            </div>
          </Link>
        </Stagger>
      </main>
      <Footer />
    </div>
  );
}