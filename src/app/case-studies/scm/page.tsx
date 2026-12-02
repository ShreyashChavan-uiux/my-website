import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function SCMCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto">
            {/* Header / Overview */}
            <div className="mb-12">
              <Link
                href="/case-studies"
                className="text-sm text-primary hover:underline mb-4 inline-block"
              >
                ← All Work
              </Link>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
                SCM – Product Design Case Study
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium text-foreground">Role:</span>{" "}
                  Product Designer, Interaction Design, Prototyping
                </div>
                <div>
                  <span className="font-medium text-foreground">Duration:</span>{" "}
                  4 months
                </div>
                <div>
                  <span className="font-medium text-foreground">Team:</span>{" "}
                  2 Designers, 3 Engineers, 1 Product Manager
                </div>
                <div>
                  <span className="font-medium text-foreground">Tools:</span>{" "}
                  Figma, Miro, Notion
                </div>
              </div>
            </div>

            {/* The Problem & Context */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                The Problem
              </h2>
              <p className="text-muted-foreground mb-4">
                The SCM (Source Control Management) project faced significant
                workflow inefficiencies. Developers spent excessive time on
                manual merge conflict resolution, code reviews, and tracking
                branch dependencies. The existing interface lacked clear
                visual hierarchies for complex code changes, leading to
                decreased productivity and onboarding challenges for new team
                members.
              </p>
              <p className="text-muted-foreground">
                Key pain points included: no unified view of branch status,
                delayed feedback loops during code reviews, and difficulty
                understanding impact of changes across the codebase. The goal
                was to create a more intuitive, efficient workflow that reduced
                cognitive load and accelerated development cycles.
              </p>
            </section>

            {/* Understanding the User */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Understanding the User
              </h2>

              <h3 className="text-lg font-medium text-foreground mb-4">
                Research Methods
              </h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                <li>
                  <strong className="text-foreground">Contextual Interviews</strong>{" "}
                  (12 engineers across seniority levels)
                </li>
                <li>
                  <strong className="text-foreground">Survey</strong> (89 responses) to
                  quantify pain points
                </li>
                <li>
                  <strong className="text-foreground">Usability Testing</strong>{" "}
                  of existing workflows
                </li>
                <li>
                  <strong className="text-foreground">Analytics Review</strong> of
                  commit and PR metrics
                </li>
              </ul>

              <h3 className="text-lg font-medium text-foreground mb-4">
                Key Insights
              </h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Average merge conflict resolution time was 42 minutes</li>
                <li>
                  67% of developers reported "frustration" with the current
                  review process
                </li>
                <li>
                  New hires took an average of 3 weeks to become proficient
                  with the SCM tooling
                </li>
              </ul>
            </section>

            {/* Design Process */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Design Process
              </h2>

              <h3 className="text-lg font-medium text-foreground mb-4">
                Information Architecture
              </h3>
              <p className="text-muted-foreground mb-6">
                We restructured the workflow into three core stages:
              </p>

              <ol className="list-decimal list-inside text-muted-foreground space-y-2 mb-6">
                <li>
                  <strong>Create</strong> → Start a branch with clear naming
                  conventions
                </li>
                <li>
                  <strong>Review</strong> → Streamlined PR process with inline
                  context and automated checks
                </li>
                <li>
                  <strong>Merge</strong> → Automated validation and clear
                  post-merge status
                </li>
              </ol>

              <h3 className="text-lg font-medium text-foreground mb-4">
                Wireframes & Iteration
              </h3>
              <p className="text-muted-foreground">
                Early low-fidelity wireframes focused on consolidating multiple
                screens into a single "Branch Timeline" view, allowing
                developers to trace changes, reviews, and merge status at a
                glance. Three rounds of usability testing informed our visual
                hierarchy and interaction patterns.
              </p>

              <blockquote className="mt-6 pt-6 border-l-4 border-muted text-muted-foreground italic">
                "The unified timeline view reduced context-switching and made
                the entire workflow feel more connected."
              </blockquote>
            </section>

            {/* Final Solution */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Final Solution
              </h2>

              <h3 className="text-lg font-medium text-foreground mb-6">
                Key Features
              </h3>

              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-3">
                    Branch Timeline View
                  </h4>
                  <p className="text-muted-foreground">
                    A horizontal timeline showing branch evolution, review
                    status, and merge readiness. Each commit is a node with
                    status indicators, comments, and approval stamps.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-foreground mb-3">
                    Smart Diff Viewer
                  </h4>
                  <p className="text-muted-foreground">
                    Side-by-side comparison with inline suggestions, automated
                    conflict resolution suggestions, and contextual documentation
                    links.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-foreground mb-3">
                    Collaborative Review Flow
                  </h4>
                  <p className="text-muted-foreground">
                    In-line commenting with threaded discussions, status
                    tracking, and required reviewer assignment based on code
                    ownership.
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-medium text-foreground mt-8 mb-4">
                Design System
              </h3>
              <p className="text-muted-foreground">
                Developed a consistent iconography set and color-coded status
                system (green = ready, yellow = needs attention, red = blocked)
                that reduced onboarding time and improved error prevention.
              </p>
            </section>

            {/* Impact */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Impact & Key Learnings
              </h2>

              <h3 className="text-lg font-medium text-foreground mb-6">
                Results
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border border-border rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    35%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Reduction in merge conflict resolution time
                  </p>
                </div>
                <div className="border border-border rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    28%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Faster PR review completion rate
                  </p>
                </div>
                <div className="border border-border rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    –50%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Onboarding time for new engineers
                  </p>
                </div>
                <div className="border border-border rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    92%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Satisfaction with the new workflow
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-medium text-foreground mt-8 mb-4">
                Key Learnings
              </h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong className="text-foreground">
                    User research is non-negotiable
                  </strong>{" "}
                  – Quantitative insights revealed problems we hadn't considered
                  in initial assumptions.
                </li>
                <li>
                  <strong className="text-foreground">Visual hierarchy drives
                    efficiency</strong>{" "}
                  – Clear information architecture reduced cognitive load
                  significantly.
                </li>
                <li>
                  <strong className="text-foreground">
                    Collaborate early with engineering
                  </strong>{" "}
                  – Feasibility discussions during wireframing saved weeks of
                  rework later.
                </li>
              </ul>
            </section>

            {/* Next steps / Reflection */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Next Steps
              </h2>
              <p className="text-muted-foreground">
                Current focus areas include integrating AI-powered suggestions
                for merge conflict resolution, expanding the component
                documentation within the platform, and conducting longitudinal
                studies to measure long-term productivity impact.
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}