import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F0E8",
        card: "#FBF9F5",
        ink: "#1E1C19",
        stone: "#6B655C",
        rule: "#E1DACD",
        clay: "#B4532E",
        moss: "#5E6B45",
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'Geist Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        measure: "38rem",
        page: "72rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(30,28,25,0.04), 0 8px 24px -12px rgba(30,28,25,0.12)",
        lift: "0 2px 4px rgba(30,28,25,0.05), 0 18px 40px -16px rgba(30,28,25,0.22)",
      },
    },
  },
  plugins: [],
} satisfies Config;
