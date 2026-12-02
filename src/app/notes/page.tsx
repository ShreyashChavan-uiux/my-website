import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function NotesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-12">
              Notes
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              This section is coming soon. Here's where I'll share design insights, process notes, and learnings from projects!
            </p>

            <div className="border border-muted rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Upcoming Content
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3"></span>
                  <span>Design process breakdowns</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3"></span>
                  <span>User research insights</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3"></span>
                  <span>Tool recommendations and workflows</span>
                </li>
              </ul>
            </div>

            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-md border border-accent text-accent font-medium hover:bg-accent hover:text-background transition-colors duration-200"
            >
              ← Back to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}