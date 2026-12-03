import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-16">
        <div className="container-page">
          <section className="section pt-20 md:pt-24">
            <h1 className="mb-12">
              About the designer
            </h1>

            <div className="space-y-8 max-w-2xl">
              <p className="text-text-muted leading-relaxed">
                I design intuitive digital experiences through deep research and
                iterative process.
              </p>

              <div className="card p-6">
                <h3 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                  Philosophy
                </h3>
                <p className="text-text-muted leading-relaxed">
                  I believe in designing for accessibility, empathy, and
                  measurable outcomes. Every design decision starts with
                  understanding users' needs, challenges, and aspirations.
                </p>
              </div>

              <div className="card p-6">
                <h3 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                  Experience
                </h3>
                <ul className="space-y-3 text-text-muted">
                  <li>
                    <strong className="text-ink">Product Designer</strong>{" "}
                    , Various Companies (2020-Present)
                  </li>
                  <li>
                    <strong className="text-ink">UX Researcher</strong>{" "}
                    , Focused on user-centered design methodologies
                  </li>
                  <li>
                    <strong className="text-ink">Frontend Development</strong>{" "}
                    , Collaboration with engineering teams
                  </li>
                </ul>
              </div>

              <div className="card p-6">
                <h3 className="text-[28px] font-display font-normal tracking-[-0.56px] leading-[1.2] text-ink mb-4">
                  Contact
                </h3>
                <p className="text-text-muted leading-relaxed mb-4">
                  I’m always open to discussing new opportunities and interesting
                  challenges. Feel free to reach out!
                </p>
                <Link
                  href="mailto:hello@shrey.dev"
                  className="link"
                >
                  hello@shrey.dev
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