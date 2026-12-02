import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <section className="py-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 font-serif">
            About
          </h1>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a UX Designer passionate about creating intuitive and
              meaningful digital experiences. My work focuses on deep user
              research, data-driven decision making, and iterative design
              processes that prioritize real-world impact.
            </p>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Philosophy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in designing for accessibility, empathy, and
                  measurable outcomes. Every design decision starts with
                  understanding users' needs, challenges, and aspirations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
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
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  I'm always open to discussing new opportunities and interesting
                  challenges. Feel free to reach out!
                </p>
                <Link
                  href="mailto:hello@shrey.dev"
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary border border-transparent rounded-lg hover:bg-primary/90 active:bg-primary/80 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-md transition-all duration-150"
                >
                  hello@shrey.dev
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}