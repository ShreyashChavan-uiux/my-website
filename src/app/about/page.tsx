import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-20 px-6 md:px-12 lg:px-20 max-w-3xl mx-auto">
        <section className="py-24">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-12 font-serif">
            About
          </h1>

          <div className="space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a UX Designer passionate about creating intuitive and
              meaningful digital experiences. My work focuses on deep user
              research, data-driven decision making, and iterative design
              processes that prioritize real-world impact.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
                Philosophy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                I believe in designing for accessibility, empathy, and
                measurable outcomes. Every design decision starts with
                understanding users' needs, challenges, and aspirations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
                Experience
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Product Designer</strong>{" "}
                  – Various Companies (2020-Present)
                </li>
                <li>
                  <strong className="text-foreground">UX Researcher</strong>{" "}
                  – Focused on user-centered design methodologies
                </li>
                <li>
                  <strong className="text-foreground">Frontend Development</strong>{" "}
                  – Collaboration with engineering teams
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-serif">
                Contact
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                I'm always open to discussing new opportunities and interesting
                challenges. Feel free to reach out!
              </p>
              <Link
                href="mailto:hello@example.com"
                className="text-accent hover:underline text-lg font-medium"
              >
                hello@example.com
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}