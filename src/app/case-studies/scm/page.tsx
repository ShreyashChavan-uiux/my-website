import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function SCMCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <section className="py-16">
          {/* Header / Overview */}
          <div className="mb-8">
            <Link
              href="/case-studies"
              className="text-sm text-muted-foreground hover:text-foreground hover:underline mb-3 inline-block font-medium focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors"
            >
              ← All Work
            </Link>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4 font-serif">
              SCM – Product Design Case Study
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
            <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
              The Problem
            </h2>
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
          </section>

          <Separator className="my-6" />

          {/* Understanding the User */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
              Understanding the User
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Research Methods
            </h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>
                <strong className="text-foreground">Contextual Interviews</strong>{" "}
                (Engineers across different roles)
              </li>
              <li>
                <strong className="text-foreground">Survey</strong> (Team feedback) to
                quantify pain points
              </li>
              <li>
                <strong className="text-foreground">Usability Testing</strong>{" "}
                of existing workflows
              </li>
              <li>
                <strong className="text-foreground">Analytics Review</strong> of
                workflow metrics
              </li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Key Insights
            </h3>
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
          </section>

          <Separator className="my-6" />

          {/* Design Process */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
              Design Process
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-3">
              Information Architecture
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We restructured the workflow into three core stages:
            </p>

            <ol className="list-decimal list-inside text-muted-foreground space-y-1 mb-4">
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

            <h3 className="text-lg font-medium text-foreground mb-3">
              Wireframes & Iteration
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Early low-fidelity wireframes focused on consolidating multiple
              screens into a single "Branch Timeline" view, allowing
              developers to trace changes, reviews, and merge status at a
              glance. Iterative testing informed our visual hierarchy and
              interaction patterns.
            </p>

            <blockquote className="mt-4 pt-4 border-l-4 border-border text-muted-foreground italic">
              "The unified timeline view reduced context-switching and made
              the entire workflow feel more connected."
            </blockquote>
          </section>

          <Separator className="my-6" />

          {/* Final Solution */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
              Final Solution
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-4">
              Key Features
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-medium text-foreground mb-2 font-serif">
                  Branch Timeline View
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  A horizontal timeline showing branch evolution, review
                  status, and merge readiness. Each commit is a node with
                  status indicators, comments, and approval stamps.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-medium text-foreground mb-2 font-serif">
                  Smart Diff Viewer
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Side-by-side comparison with inline suggestions, automated
                  conflict resolution suggestions, and contextual documentation
                  links.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-medium text-foreground mb-2 font-serif">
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
          </section>

          <Separator className="my-6" />

          {/* Impact */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
              Impact
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl md:text-3xl font-bold text-accent mb-1">
                    Measured Improvement
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Reduced resolution times and streamlined collaboration
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Badge variant="default" className="text-2xl md:text-3xl font-bold mb-1">
                    92%
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    User satisfaction with the new workflow
                  </p>
                </CardContent>
              </Card>
            </div>

            <h3 className="text-lg font-medium text-foreground mt-6 mb-3">
              Key Learnings
            </h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>
                <strong className="text-foreground">
                  User research is essential
                </strong>{" "}
                – Insights revealed problems we hadn't considered in initial
                assumptions.
              </li>
              <li>
                <strong className="text-foreground">Visual hierarchy drives
                  efficiency</strong>{" "}
                – Clear information architecture reduced cognitive load.
              </li>
              <li>
                <strong className="text-foreground">
                  Collaborate early with engineering
                </strong>{" "}
                – Technical feasibility discussions informed design decisions.
              </li>
            </ul>
          </section>

          <Separator className="my-6" />

          {/* Next steps / Reflection */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3 font-serif">
              Next Steps
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Future improvements could include AI-powered suggestions for
              merge conflict resolution, enhanced documentation integration,
              and expanded analytics for productivity insights.
            </p>
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}