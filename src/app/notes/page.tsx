import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function NotesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-16">
        <div className="container-page">
          <section className="section pt-20 md:pt-24">
            <h1 className="mb-8">
              Notes
            </h1>

            <p className="text-text-muted leading-relaxed mb-12 max-w-2xl">
              Design insights, process breakdowns, and learnings from my practice.
            </p>

            <div className="card p-6 mb-12">
              <h2 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                Upcoming Content
              </h2>
              <ul className="space-y-2 text-text-muted">
                <li>Design process breakdowns</li>
                <li>User research insights</li>
                <li>Tool recommendations and workflows</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/case-studies"
                className="link"
              >
                All Case Studies
              </Link>
              <Link
                href="/about"
                className="link"
              >
                About
              </Link>
            </div>
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}