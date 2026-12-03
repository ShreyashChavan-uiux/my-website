import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function SCMCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-16">
        <div className="container-page">
          <section className="section pt-20 md:pt-24">
            <div className="mb-8">
              <Link
                href="/case-studies"
                className="link text-sm"
              >
                All Case Studies
              </Link>

              <h1 className="mt-4 mb-6">
                SCM: Product Design Case Study
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-text-muted">
                <div>
                  <span className="font-medium text-ink">Role:</span>{" "}
                  Product Designer, Interaction Design, Prototyping
                </div>
                <div>
                  <span className="font-medium text-ink">Duration:</span>{" "}
                  4 months
                </div>
                <div>
                  <span className="font-medium text-ink">Tools:</span>{" "}
                  Figma, Miro, Notion
                </div>
              </div>
            </div>

            <hr className="border-border my-12" />

            {/* The Problem & Context */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-6">
                The Problem
              </h2>
              <p className="text-text-muted mb-4 leading-relaxed">
                The SCM (Source Control Management) project faced significant
                workflow inefficiencies. Developers spent excessive time on
                manual merge conflict resolution, code reviews, and tracking
                branch dependencies. The existing interface lacked clear
                visual hierarchies for complex code changes, leading to
                decreased productivity and onboarding challenges for new team
                members.
              </p>
              <p className="text-text-muted leading-relaxed">
                Key pain points included: no unified view of branch status,
                delayed feedback loops during code reviews, and difficulty
                understanding impact of changes across the codebase. The goal
                was to create a more intuitive, efficient workflow that reduced
                cognitive load and accelerated development cycles.
              </p>
            </section>

            <hr className="border-border my-12" />

            {/* Understanding the User */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-6">
                Understanding the User
              </h2>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-4">
                Research Methods
              </h3>
              <ul className="list-disc list-inside text-text-muted space-y-2 mb-8">
                <li>
                  <strong className="text-ink">Contextual Interviews</strong>{" "}
                  (Engineers across different roles)
                </li>
                <li>
                  <strong className="text-ink">Survey</strong> (Team feedback) to
                  quantify pain points
                </li>
                <li>
                  <strong className="text-ink">Usability Testing</strong>{" "}
                  of existing workflows
                </li>
                <li>
                  <strong className="text-ink">Analytics Review</strong> of
                  workflow metrics
                </li>
              </ul>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-4">
                Key Insights
              </h3>
              <ul className="list-disc list-inside text-text-muted space-y-2">
                <li>
                  Identified significant time spent on merge conflict resolution
                </li>
                <li>
                  Discovered frustrations in the current review process
                </li>
                <li>
                  Onboarding took considerable time for new team members
                </li>
              </ul>
            </section>

            <hr className="border-border my-12" />

            {/* Design Process */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-6">
                Design Process
              </h2>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-4">
                Information Architecture
              </h3>
              <p className="text-text-muted mb-6 leading-relaxed">
                We restructured the workflow into three core stages:
              </p>

              <ol className="list-decimal list-inside text-text-muted space-y-2 mb-6">
                <li>
                  <strong>Create:</strong> Start a branch with clear naming
                  conventions.
                </li>
                <li>
                  <strong>Review:</strong> PR process with inline context and automated checks.
                </li>
                <li>
                  <strong>Merge:</strong> Automated validation and clear
                  post-merge status.
                </li>
              </ol>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-4">
                Wireframes & Iteration
              </h3>
              <p className="text-text-muted leading-relaxed mb-6">
                Early low-fidelity wireframes focused on consolidating multiple
                screens into a single “Branch Timeline” view, allowing
                developers to trace changes, reviews, and merge status at a
                glance. Iterative testing informed our visual hierarchy and
                interaction patterns.
              </p>

              <blockquote className="mt-8 pt-4 pl-4 border-l-4 border-border text-text-muted italic">
                “The unified timeline view reduced context-switching and made
                the entire workflow feel more connected.”
              </blockquote>
            </section>

            <hr className="border-border my-12" />

            {/* Final Solution */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-6">
                Final Solution
              </h2>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-6">
                Key Features
              </h3>

              <div className="space-y-10">
                <div>
                  <h4 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-3">
                    Branch Timeline View
                  </h4>
                  <p className="text-text-muted leading-relaxed">
                    A horizontal timeline showing branch evolution, review
                    status, and merge readiness. Each commit is a node with
                    status indicators, comments, and approval stamps.
                  </p>
                </div>

                <div>
                  <h4 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-3">
                    Smart Diff Viewer
                  </h4>
                  <p className="text-text-muted leading-relaxed">
                    Side-by-side comparison with inline suggestions, automated
                    conflict resolution suggestions, and contextual documentation
                    links.
                  </p>
                </div>

                <div>
                  <h4 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-3">
                    Collaborative Review Flow
                  </h4>
                  <p className="text-text-muted leading-relaxed">
                    In-line commenting with threaded discussions, status
                    tracking, and required reviewer assignment based on code
                    ownership.
                  </p>
                </div>
              </div>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mt-12 mb-4">
                Design System
              </h3>
              <p className="text-text-muted leading-relaxed">
                Developed a consistent iconography set and color-coded status
                system (green = ready, yellow = needs attention, red = blocked)
                that reduced onboarding time and improved error prevention.
              </p>
            </section>

            <hr className="border-border my-12" />

            {/* Impact */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-6">
                Impact
              </h2>

              <h3 className="text-[18px] font-display font-normal tracking-[-0.36px] leading-[1.5] text-ink mb-4">
                Key Learnings
              </h3>
              <ul className="list-disc list-inside text-text-muted space-y-2">
                <li>
                  <strong className="text-ink">User research is essential</strong>{" "}
                  , Insights revealed problems we hadn’t considered in initial
                  assumptions.
                </li>
                <li>
                  <strong className="text-ink">Visual hierarchy drives
                    efficiency</strong>{" "}
                  , Clear information architecture reduced cognitive load.
                </li>
                <li>
                  <strong className="text-ink">Collaborate early with engineering</strong>{" "}
                  , Technical feasibility discussions informed design decisions.
                </li>
              </ul>
            </section>

            <hr className="border-border my-12" />

            {/* Next steps / Reflection */}
            <section className="mb-16">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                Next Steps
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Future improvements could include AI-powered suggestions for
                merge conflict resolution, enhanced documentation integration,
                and expanded analytics for productivity insights.
              </p>
            </section>

            {/* Progression Footer */}
            <div className="mt-16 pt-12 border-t border-border">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  href="/case-studies"
                  className="link text-sm"
                >
                  All Case Studies
                </Link>
                <div className="text-center sm:text-right">
                  <p className="text-text-muted mb-2">
                    Finished this case study?
                  </p>
                  <Link
                    href="/about"
                    className="btn-text"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}