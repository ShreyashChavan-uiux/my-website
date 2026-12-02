import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <section className="py-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 font-serif">
            Work
          </h1>

          <div className="space-y-8">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="block border border-border bg-card rounded-lg p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <CardHeader className="p-0 mb-3">
                  <h2 className="text-2xl font-bold text-foreground font-serif">
                    {study.title}
                  </h2>
                </CardHeader>
                <CardContent className="p-0">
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
                </CardContent>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}