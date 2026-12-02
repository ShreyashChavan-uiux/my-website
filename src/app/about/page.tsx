import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SidebarNav />
      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-12">
              About
            </h1>

            <div className="max-w-3xl">
              <p className="text-lg text-muted-foreground mb-8">
                I'm a UX Designer passionate about creating intuitive and
                meaningful digital experiences. My work focuses on deep user
                research, data-driven decision making, and iterative design
                processes that prioritize real-world impact.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">
                Philosophy
              </h2>
              <p className="text-muted-foreground mb-8">
                I believe in designing for accessibility, empathy, and
                measurable outcomes. Every design decision starts with
                understanding users' needs, challenges, and aspirations.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">
                Experience
              </h2>
              <ul className="space-y-3 text-muted-foreground mb-8">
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

              <h2 className="text-2xl font-bold text-foreground mb-4">
                Contact
              </h2>
              <p className="text-muted-foreground mb-4">
                I'm always open to discussing new opportunities and interesting
                challenges. Feel free to reach out!
              </p>

              <Link
                href="mailto:hello@example.com"
                className="text-primary hover:underline text-lg"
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