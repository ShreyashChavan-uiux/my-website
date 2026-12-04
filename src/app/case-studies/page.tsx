import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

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
    <div className="flex flex-col min-h-screen bg-bg">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-16">
        <div className="container-page">
          <section className="section pt-20 md:pt-24">
            <h1 className="mb-12">
              Case Studies
            </h1>

            <div className="grid grid-responsive gap-8">
              {caseStudies.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  data-cursor="View Case Study"
                >
                  <div className="card p-6 transition-colors duration-150 hover:border-accent">
                    <div className="mb-4">
                      <span className="text-xs font-medium text-text-muted">
                        {study.category}
                      </span>
                    </div>
                    <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                      {study.title}
                    </h2>
                    <p className="text-text-muted mb-4 leading-relaxed">
                      {study.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-text-muted border border-border px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-border">
              <p className="text-center text-text-muted mb-6">
                Interested in working together? Let’s explore what we can build
                together.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/about"
                  className="btn-text"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}