import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FunPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-3xl mx-auto">
        <section className="py-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 font-serif">
            Fun
          </h1>

          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            This section is coming soon. Here's where I'll share interesting projects,
            experiments, and creative explorations!
          </p>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Upcoming Content</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3" />
                  <span>Design experiments and prototypes</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3" />
                  <span>Creative coding projects</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-accent mr-3" />
                  <span>Design tools and utilities</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Button variant="outline" size="default">
            <Link href="/" className="block">
              ← Back to Home
            </Link>
          </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}