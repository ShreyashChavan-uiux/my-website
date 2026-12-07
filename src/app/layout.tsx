import type { Metadata } from "next";
import "./globals.css";
import { AiAssistantClientWrapper } from "@/components/ai-assistant/ClientWrapper";
import { TopNav } from "@/components/top-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomCursor } from "@/components/CustomCursor";
import { ThemeToggle } from "@/components/ThemeToggle";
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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-bg text-text font-sans antialiased">
        <ThemeProvider>
          <CustomCursor />
          <TopNav />
          <AiAssistantClientWrapper>
            <Template>{children}</Template>
          </AiAssistantClientWrapper>
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}