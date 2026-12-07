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
      {/* Right drawer placeholder for AI assistant */}
      <div className="hidden lg:block fixed top-4 right-4 z-40">
        <button
          type="button"
          aria-label="Open AI chat"
          aria-expanded="false"
          className="group flex items-center h-8 overflow-hidden rounded-full transition-colors duration-200 text-ink-40 hover:text-accent"
        >
          <span className="flex items-center justify-center w-8 h-8 shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="5.63604" y="6.16602" width="0.75" height="2.25" transform="rotate(-45 5.63604 6.16602)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="17.8337" y="5.6358" width="0.75" height="2.25" transform="rotate(45 17.8337 5.6358)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="18.364" y="17.832" width="0.75" height="2.25" transform="rotate(135 18.364 17.832)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="6.1665" y="18.3642" width="0.75" height="2.25" transform="rotate(-135 6.1665 18.3642)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="15.375" y="12.375" width="0.75" height="5.25" transform="matrix(0 -1 1 0 3 27.75)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="3.375" y="12.375" width="0.75" height="5.25" transform="rotate(-90 3.375 12.375)" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="11.625" y="3.375" width="0.75" height="5.25" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="11.625" y="15.375" width="0.75" height="5.25" fill="currentColor" fill-opacity="0.35" stroke="currentColor" strokeWidth="0.75"></rect>
              <rect x="8.81798" y="12" width="4.5" height="4.5" transform="rotate(-45 8.81798 12)" stroke="currentColor" strokeWidth="1.5"></rect>
            </svg>
          </span>
          <span className="grid min-w-0 transition-[grid-template-columns] duration-200 ease-out grid-cols-[0fr] group-hover:grid-cols-[1fr]">
            <span className="overflow-hidden min-w-0">
              <span className="block pr-2.5 text-[15px] leading-none whitespace-nowrap text-accent">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M8 0L8.7 5.8H15L9.3 8.7L8 13.4L6.7 8.7H0.3L4.3 5.8L8 0Z" fill="currentColor" />
                </svg>
              </span>
            </span>
          </span>
        </button>
      </div>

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
                      {/* SCM Timeline Card - designed artifact */}
                      <div className="relative bg-surface rounded-none border border-border shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-none bg-accent" />
                            <span className="text-[11px] font-medium text-ink">ACTIVE</span>
                          </div>
                          <span className="text-[11px] text-ink-40">2 days ago</span>
                        </div>
                        <div className="font-mono text-[13px] text-ink leading-5">
                          <div className="flex items-start gap-2">
                            <span className="text-ink-40">...</span>
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <span className="text-accent">main</span>
                                <span className="text-ink-40">merge request</span>
                              </div>
                              <div className="text-ink-60 text-[12px] truncate">
                                fix: update timeline visualization for branch status display
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-3 pt-3 border-t border-border">
                          <span className="text-[11px] text-ink-40">Commits</span>
                          <span className="text-[11px] text-ink-40">14</span>
                          <span className="text-[11px] text-ink-40">review</span>
                        </div>
                      </div>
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