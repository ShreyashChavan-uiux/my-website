import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Reveal, Stagger } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/progress-bar";
import { BackToTop } from "@/components/back-to-top";

export default function SCMCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <ProgressBar />
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <BackToTop />
        <Stagger>
          {/* Header / Overview */}
          <div className="mb-8">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground glass hover:bg-muted hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 transition-colors duration-150"
            >
              All Case Studies
            </Link>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4 font-display">
              SCM: Product Design Case Study
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div>
                <span className="font-medium text-foreground">Role:</span>{" "}
                Product Designer, Interaction Design, Prototyping
              </div>
              <div>
                <span className="font-medium text-foreground">Duration:</span>{" "}
                4 months
              </div>
              <div>
                <span className="font-medium text-foreground">Tools:</span>{" "}
                Figma, Miro, Notion
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* The Problem & Context */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-display">
              The Problem
            </h2>
            <Reveal>
              <p className="text-muted-foreground mb-3 leading-relaxed">
                The SCM (Source Control Management) project faced significant
                workflow inefficiencies. Developers spent excessive time on
                manual merge conflict resolution, code reviews, and tracking
                branch dependencies. The existing interface lacked clear
                visual hierarchies for complex code changes, leading to
                decreased productivity and onboarding challenges for new team
                members.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Key pain points included: no unified view of branch status,
                delayed feedback loops during code reviews, and difficulty
                understanding impact of changes across the codebase. The goal
                was to create a more intuitive, efficient workflow that reduced
                cognitive load and accelerated development cycles.
              </p>
            </Reveal>
          </section>

          <Separator className="my-6" />

          {/* Understanding the User */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-display">
              Understanding the User
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Research Methods
            </h3>
            <Reveal>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>
                  {" "}
                  <strong className="text-foreground">Contextual Interviews</strong>{" "}
                  (Engineers across different roles)
                </li>
                <li>
                  {" "}
                  <strong className="text-foreground">Survey</strong> (Team feedback) to
                  quantify pain points
                </li>
                <li>
                  {" "}
                  <strong className="text-foreground">Usability Testing</strong>{" "}
                  of existing workflows
                </li>
                <li>
                  {" "}
                  <strong className="text-foreground">Analytics Review</strong> of
                  workflow metrics
                </li>
              </ul>
            </Reveal>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Key Insights
            </h3>
            <Reveal>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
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
            </Reveal>
          </section>

          <Separator className="my-6" />

          {/* Design Process */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-display">
              Design Process
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Information Architecture
            </h3>
            <Reveal>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We restructured the workflow into three core stages:
              </p>

              <ol className="list-decimal list-inside text-muted-foreground space-y-1 mb-4">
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

              <h3 className="text-lg font-medium text-foreground mb-3">
                Wireframes & Iteration
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Early low-fidelity wireframes focused on consolidating multiple
                screens into a single “Branch Timeline” view, allowing
                developers to trace changes, reviews, and merge status at a
                glance. Iterative testing informed our visual hierarchy and
                interaction patterns.
              </p>

              <blockquote className="mt-4 pt-4 pl-4 border-l-4 border-border text-muted-foreground italic">
                “The unified timeline view reduced context-switching and made
                the entire workflow feel more connected.”
              </blockquote>
            </Reveal>
          </section>

          <Separator className="my-6" />

          {/* Final Solution */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-display">
              Final Solution
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-4">
              Key Features
            </h3>

            <Reveal>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2 font-display">
                    Branch Timeline View
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    A horizontal timeline showing branch evolution, review
                    status, and merge readiness. Each commit is a node with
                    status indicators, comments, and approval stamps.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2 font-display">
                    Smart Diff Viewer
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Side-by-side comparison with inline suggestions, automated
                    conflict resolution suggestions, and contextual documentation
                    links.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2 font-display">
                    Collaborative Review Flow
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    In-line commenting with threaded discussions, status
                    tracking, and required reviewer assignment based on code
                    ownership.
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-medium text-foreground mt-6 mb-3">
                Design System
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Developed a consistent iconography set and color-coded status
                system (green = ready, yellow = needs attention, red = blocked)
                that reduced onboarding time and improved error prevention.
              </p>
            </Reveal>
          </section>

          <Separator className="my-6" />

          {/* Impact */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-display">
              Impact
            </h2>

            <h3 className="text-lg font-medium text-foreground mt-6 mb-3">
              Key Learnings
            </h3>
            <Reveal>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>
                  <strong className="text-foreground">
                    User research is essential
                  </strong>{" "}
                  , Insights revealed problems we hadn&apos;t considered in initial
                  assumptions.
                </li>
                <li>
                  <strong className="text-foreground">Visual hierarchy drives
                    efficiency</strong>{" "}
                  , Clear information architecture reduced cognitive load.
                </li>
                <li>
                  <strong className="text-foreground">
                    Collaborate early with engineering
                  </strong>{" "}
                  , Technical feasibility discussions informed design decisions.
                </li>
              </ul>
            </Reveal>
          </section>

          <Separator className="my-6" />

          {/* Next steps / Reflection */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3 font-display">
              Next Steps
            </h2>
            <Reveal>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Future improvements could include AI-powered suggestions for
                merge conflict resolution, enhanced documentation integration,
                and expanded analytics for productivity insights.
              </p>
            </Reveal>
          </section>
        </Stagger>

        {/* Progression Footer */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground glass hover:bg-muted hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 transition-colors duration-150"
            >
              All Case Studies
            </Link>
            <div className="text-center sm:text-right">
              <p className="text-muted-foreground mb-2">
                Finished this case study?
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground glass hover:bg-muted hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 transition-colors duration-150"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}