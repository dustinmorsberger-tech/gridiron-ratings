import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        pitch: { 950: "#050810", 900: "#090e1a", 800: "#0f1628", 700: "#1a2240", 600: "#243058" },
        turf: { 400: "#4ade80", 500: "#22c55e" },
        ember: { 400: "#fb923c", 500: "#f97316" },
        gold: { 300: "#fde68a", 400: "#fbbf24", 500: "#f59e0b" },
        ice: { 400: "#60a5fa" },
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: { grid: "40px 40px" },
    },
  },
  plugins: [],
};
export default config;
