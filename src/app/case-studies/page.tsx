import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const caseStudies = [
  {
    title: "SCM - Product Design Case Study",
    slug: "scm",
    excerpt:
      "A comprehensive redesign of the SCM (Source Control Management) project workflow. This case study explores user research, information architecture, and high-fidelity prototype development for improved developer experience.",
    tags: ["UX Design", "Product Design", "Research", "Prototyping"],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto">
        <section className="py-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 font-serif">
            Work
          </h1>

          <div className="space-y-6">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group block focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg hover:shadow-lg transition-all duration-150"
              >
                <div className="border border-border bg-card rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-foreground font-serif mb-3">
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
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}