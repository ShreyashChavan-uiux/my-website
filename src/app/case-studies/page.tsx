import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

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
    <div className="flex flex-col min-h-screen">
      <SidebarNav />
      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-12">
              Work
            </h1>

            <div className="space-y-12">
              {caseStudies.map((study) => (
                <article
                  key={study.slug}
                  className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h2 className="text-2xl font-bold text-foreground mb-4 md:mb-0">
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {study.title}
                      </Link>
                    </h2>
                  </div>
                  <p className="text-muted-foreground mb-4 max-w-2xl">
                    {study.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-xs font-medium bg-muted rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}