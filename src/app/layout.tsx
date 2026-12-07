import type { Metadata } from "next";
import "./globals.css";
import { AiAssistantClientWrapper } from "@/components/ai-assistant/ClientWrapper";
import { SidebarNav } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomCursor } from "@/components/CustomCursor";
import Template from "./template";

export const metadata: Metadata = {
  title: {
    default: "Shreyash Chavan | Product Designer",
    template: "%s | Shrey",
  },
  description:
    "Personal portfolio of Shreyash Chavan, product designer. Case studies, design work, and experiments.",
  keywords: ["Product Design", "Portfolio", "Case Study", "UX"],
  authors: [{ name: "Shreyash Chavan" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-text font-sans antialiased">
        <ThemeProvider>
          <CustomCursor />
          <SidebarNav />
          <AiAssistantClientWrapper>
            <Template>{children}</Template>
          </AiAssistantClientWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}