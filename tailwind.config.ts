import { type Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        primaryForeground: "hsl(var(--primary-foreground))",
        muted: "hsl(var(--muted))",
        mutedForeground: "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        card: {
          background: "hsl(var(--card-background))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      container: {
        center: true,
        padding: "2rem",
      },
      maxWidth: {
        xs: "48rem",
      },
    },
  },
  plugins: [],
} satisfies Config;