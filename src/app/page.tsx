"use client";

import Link from "next/link";
import { useState } from "react";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistantProvider } from "@/components/ai-assistant/AiAssistantProvider";
import { AssistantTrigger } from "@/components/ai-assistant/AssistantTrigger";
import { AiAssistant } from "@/components/ai-assistant/AiAssistant";

const projects = [
  {
    title: "SCM: Product Design Case Study",
    slug: "scm",
    excerpt: "A comprehensive redesign of the SCM (Source Control Management) project workflow.",
  },
];

export default function HomePage() {
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <AiAssistantProvider>
      <div className="flex flex-col min-h-screen bg-bg">
        <SidebarNav />
        <main className="flex-1 md:ml-48 pb-16">
          <div className="container-page">
            {/* Hero Section */}
            <header className="section pt-20 md:pt-24">
              <div className="max-w-2xl">
                <h1 className="mb-8">
                  Shreyash is a product designer.
                </h1>

                {/* Currently / Previously Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-12">
                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-text-muted">Designing</h2>
                    <p className="leading-relaxed">
                      UI/UX &amp; Product Designer · Mumbai, India
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-text-muted">Previously</h2>
                    <p className="leading-relaxed">
                      End-to-end product systems, user research, and interactive web
                      applications.
                    </p>
                  </div>
                </div>

                {/* View Work CTA */}
                <div className="inline-block">
                  <Link
                    href="/case-studies"
                    className="btn-primary"
                  >
                    View My Work
                  </Link>
                </div>
              </div>
            </header>

            {/* Project Grid */}
            <section className="section-sm">
              <div className="grid grid-responsive gap-8">
                {projects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/case-studies/${project.slug}`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <div className="card p-6 transition-colors duration-150 hover:border-accent">
                      <h3 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-3">
                        {project.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed">
                        {project.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <Footer />
        </main>
        <AssistantTrigger />
        <AiAssistant open={assistantOpen} onOpenChange={setAssistantOpen} />
      </div>
    </AiAssistantProvider>
  );
}