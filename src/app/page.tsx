import Link from "next/link";
import { Footer } from "@/components/footer";

const projects = [
  {
    title: "SCM: Product Design Case Study",
    category: "Product Design",
    year: "2024",
    slug: "scm",
    excerpt: "A comprehensive redesign of the SCM (Source Control Management) project workflow.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* Main content area */}
      <main className="flex-1 min-w-0 overflow-y-auto px-6 md:px-12 pt-20 pb-16 max-w-6xl mx-auto">
        <div className="page-margin min-h-full flex flex-col">
          {/* Hero Section */}
          <header className="flex flex-col pt-16 pb-24">
            <div className="max-w-2xl">
              <h1 className="hero-headline">
                Shreyash is a product designer.
              </h1>

              {/* Currently / Previously Section */}
              <div className="grid md:grid-cols-8 gap-x-gutter gap-y-8 pt-10 pb-8">
                <div className="col-span-2 flex flex-col gap-1">
                  <p className="text-[15px] text-ink-40 m-0">Designing</p>
                  <p className="text-[15px] text-ink-60 m-0 leading-[1.1]">
                    Product Designer · Mumbai, India
                  </p>
                </div>
                <div className="col-span-4 max-w-96 flex flex-col gap-1">
                  <p className="text-[15px] text-ink-40 m-0">Previously</p>
                  <p className="text-[15px] text-ink-60 m-0 leading-[1.1]">
                    End-to-end product systems, user research, and interactive web
                    applications.
                  </p>
                </div>
              </div>

              {/* View Work CTA */}
              <div className="inline-block">
                <Link
                  href="/case-studies"
                  className="btn-primary text-sm"
                >
                  View My Work
                </Link>
              </div>
            </div>
          </header>

          {/* Project Grid - Staggered 2-column */}
          <section className="pb-16">
            <div className="grid gap-x-gutter gap-y-8 grid-cols-1 md:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/case-studies/${project.slug}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-300 ease-in-out"
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative w-full">
                      <div className="aspect-[16:9] rounded-none bg-surface border border-border" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-3">
                        {project.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed text-sm">
                        {project.excerpt}
                      </p>
                      <p className="text-ink text-[15px] leading-none">
                        {project.category} · {project.year}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}