import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "OpenAI x Hardware",
    status: "Concept 2025",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop",
    href: "/case-studies/scm",
    side: "left"
  },
  {
    title: "Notion",
    status: "Shipped 2026",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "right"
  },
  {
    title: "Cognition AI",
    status: "Contract 2026",
    image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "left"
  },
  {
    title: "Ramp",
    status: "Shipping 2026",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "right"
  },
  {
    title: "Figma",
    status: "Concept 2025",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "left"
  },
  {
    title: "Amazon Alexa+",
    status: "Contract 2025",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "right"
  },
  {
    title: "Etch",
    status: "Concept 2025",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "left"
  },
  {
    title: "PokerGPT",
    status: "Shipped 2023",
    image: "https://images.unsplash.com/photo-1511193311914-0346f16efe90?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "right"
  },
  {
    title: "1Password",
    status: "Shipped 2025",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "left"
  },
  {
    title: "Earth",
    status: "Shipped 2023",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
    href: "#",
    side: "right"
  }
];

export default function HomePage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <SidebarNav />

      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 mx-auto">
        {/* Hero Section - Storytelling Layout */}
        <header className="pt-12 md:pt-16 pb-8 max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-serif text-foreground tracking-tight mb-8">
            Shreyash is a product designer who <span className="text-accent font-semibold">builds for fun.</span>
          </h1>

          {/* Currently / Previously Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-8">
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground/60">Currently</h2>
              <p className="text-[15px] leading-relaxed text-foreground/80 font-medium">
                Designing @ <Link href="https://ramp.com" className="underline underline-offset-4 decoration-muted-foreground/30 hover:decoration-accent transition-colors">Ramp</Link>
                <br />
                in Mumbai, India
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground/60">Previously</h2>
              <p className="text-[15px] leading-relaxed text-foreground/80 font-medium">
                Design engineered @ <Link href="#" className="underline underline-offset-4 decoration-muted-foreground/30 hover:decoration-accent transition-colors">Notion</Link>, engineered @ Bloomberg,
                designed @ 1Password, <Link href="/about" className="underline underline-offset-4 decoration-muted-foreground/30 hover:decoration-accent transition-colors">and more</Link>.
              </p>
            </div>
          </div>

          {/* View Work CTA */}
          <Button variant="default" size="lg" className="inline-flex items-center justify-center">
            <Link href="/case-studies" className="block">
              View My Work <span className="ml-2">→</span>
            </Link>
          </Button>
        </header>

        {/* Project Grid - Staggered Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 md:gap-y-16 max-w-4xl">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={cn(
                "group relative",
                idx % 2 !== 0 ? "md:mt-16" : "" // Staggered effect
              )}
            >
              <Link
                href={project.href}
                className={cn(
                  "group/link block relative focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg overflow-hidden rounded-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200",
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105"
                  />
                  {/* Accent dots like in design system */}
                  {idx % 3 === 0 && (
                    <div className="absolute -right-4 top-1/2 w-2.5 h-2.5 bg-accent rounded-sm hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  )}
                </div>
                <div className="flex items-baseline space-x-1 text-xs">
                  <span className="font-semibold text-foreground/90">{project.title}</span>
                  <span className="text-muted-foreground/50">/</span>
                  <span className="text-muted-foreground/70">{project.status}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-border/40 pt-6 text-xs font-medium text-muted-foreground/80 tracking-wider uppercase">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors">LinkedIn</Link>
            <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors">Email</Link>
            <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors">X</Link>
            <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors">Instagram</Link>
            <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-sm focus-visible:px-1 py-1 transition-colors">Devpost</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}