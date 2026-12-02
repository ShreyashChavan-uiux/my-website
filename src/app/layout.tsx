import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Shrey | UX Designer",
    template: "%s | Shrey",
  },
  description: "Personal portfolio of Shrey, UX Designer. Case studies, design work, and insights from projects like SCM.",
  keywords: ["UX Design", "Portfolio", "Case Study", "SCM"],
  authors: [{ name: "Shrey" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
        {children}
      </body>
    </html>
  );
}