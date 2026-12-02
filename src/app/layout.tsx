import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "Shrey | UX Designer",
    template: "%s | Shrey",
  },
  description:
    "Personal portfolio of Shrey, UX Designer. Case studies, design work, and insights from projects.",
  keywords: ["UX Design", "Portfolio", "Case Study", "SCM"],
  authors: [{ name: "Shrey" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", geist.variable)}>
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
        {children}
      </body>
    </html>
  );
}