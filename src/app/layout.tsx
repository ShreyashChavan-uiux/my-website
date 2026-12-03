import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="scroll-smooth font-sans">
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
        {children}
      </body>
    </html>
  );
}