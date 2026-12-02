import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto">
            {/* Hero Section */}
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
                <span className="block">I'm</span>
                <span className="block">Shrey.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-md">
                I design products that solve real problems through thoughtful
                research and intuitive experiences.
              </p>
            </div>

            {/* Featured Work */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Featured Work
              </h2>

              <div className="space-y-8">
                <Link
                  href="/case-studies/scm"
                  className="group block border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        SCM - Product Design Case Study
                      </h3>
                      <p className="text-muted-foreground max-w-2xl">
                        A comprehensive redesign of the SCM (Source Control
                        Management) project workflow. This case study explores
                        user research, information architecture, and
                        high-fidelity prototype development for improved
                        developer experience.
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                About Me
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                View All Work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}