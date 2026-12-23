import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F5",
        card: "#FFFFFF",
        ink: "#1D1D1F",
        stone: "#6E6A63",
        rule: "#E8E3DA",
        clay: "#A9542F",
        moss: "#5E6B45",
        sand: "#F1ECE3",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        measure: "36rem",
        page: "68rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(30,28,25,0.04), 0 8px 24px -12px rgba(30,28,25,0.12)",
        lift: "0 2px 4px rgba(30,28,25,0.05), 0 18px 40px -16px rgba(30,28,25,0.22)",
      },
    },
  },
  plugins: [],
} satisfies Config;
