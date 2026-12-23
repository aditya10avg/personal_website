import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101214",
        raised: "#181B1E",
        rule: "#2B2F33",
        bone: "#ECE7DD",
        ash: "#8F8C85",
        haldi: "#E9B425",
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
        display: ["'IBM Plex Sans Condensed'", "'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        measure: "40rem",
        page: "68rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
