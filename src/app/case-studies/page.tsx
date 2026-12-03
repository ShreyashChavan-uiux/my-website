import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Reveal, Stagger } from "@/components/motion";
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
          "border border-border bg-card text-foreground glass hover:bg-muted hover:text-accent focus-visible:ring-accent",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const caseStudies = [
  {
    title: "SCM: Product Design Case Study",
    slug: "scm",
    excerpt:
      "A comprehensive redesign of the SCM (Source Control Management) project workflow. This case study explores user research, information architecture, and high-fidelity prototype development for improved developer experience.",
    tags: ["UX Design", "Product Design", "Research", "Prototyping"],
    category: "Shipped",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto">
        <section className="py-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-8 font-display">
            Case Studies
          </h1>

          <Stagger className="space-y-6">
            {caseStudies.map((study) => (
              <Reveal key={study.slug}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group block focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg hover:shadow-lg transition-shadow duration-150"
                >
                  <div className="border border-border bg-card rounded-lg p-6 glass">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs font-mono tracking-wide">
                        {study.category}
                      </Badge>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground font-display mb-3">
                      {study.title}
                    </h2>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {study.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </Stagger>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-center text-muted-foreground mb-6">
              Interested in working together? Let&apos;s explore what we can build
              together.
            </p>
            <div className="flex justify-center">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2 text-sm font-medium text-foreground glass hover:bg-muted hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-md transition-colors duration-150"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}