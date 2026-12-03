import Link from "next/link";
import { SidebarNav } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Reveal, Stagger, TiltCard } from "@/components/motion";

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

      <main className="flex-1 md:ml-48 pb-12 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto">
        {/* Hero Section - Storytelling Layout */}
        <header className="pt-12 md:pt-16 pb-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-display text-foreground tracking-tight mb-8">
            Shreyash is a product designer who <span className="text-accent font-semibold">builds for fun.</span>
          </h1>

          {/* Currently / Previously Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-8">
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground/60">Currently</h2>
              <p className="text-[15px] leading-relaxed text-foreground/80 font-medium">
                Designing @ <Link href="https://ramp.com" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-all duration-150">Ramp</Link>
                <br />
                in Mumbai, India
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground/60">Previously</h2>
              <p className="text-[15px] leading-relaxed text-foreground/80 font-medium">
                Design engineered @ <Link href="#" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-all duration-150">Notion</Link>, engineered @ Bloomberg,
                designed @ 1Password, <Link href="/about" className="underline decoration-muted-foreground/30 hover:decoration-accent hover:text-accent transition-all duration-150">and more</Link>.
              </p>
            </div>
          </div>

          {/* View Work CTA */}
          <div className="inline-block">
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-primary-foreground bg-primary border border-transparent rounded-lg hover:bg-primary/90 active:bg-primary/80 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-md transition-all duration-150"
            >
              View My Work <span className="ml-2">→</span>
            </Link>
          </div>
        </header>

        {/* Project Grid - Clean Layout */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 max-w-4xl">
          {projects.map((project, idx) => (
            <Reveal key={idx}>
              <TiltCard>
                <Link
                  href={project.href}
                  className="group block focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg overflow-hidden rounded-md hover:shadow-lg transition-all duration-150"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted mb-3">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-150 ease-in-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline space-x-1 text-xs">
                    <span className="font-semibold text-foreground/90">{project.title}</span>
                    <span className="text-muted-foreground/50">/</span>
                    <span className="text-muted-foreground/70">{project.status}</span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </Stagger>
      </main>
      <Footer />
    </div>
  );
}