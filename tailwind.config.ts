import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Same palette as MeetBook Pro / Business Hub — light, editorial,
        // and consistent with the actual product work instead of a
        // generic dark-mode template.
        paper: "#FFFBEB",
        navy: "#0F172A",
        border: "rgba(15,23,42,0.12)",
        "border-dark": "rgba(255,255,255,0.12)",
        accent: {
          DEFAULT: "#059669", // Emerald — primary interactive color: labels, links, hovers
          soft: "#34d399", // lighter tint for use on the dark Contact section
        },
        cta: "#D97706", // Amber — reserved for CTA buttons only, per the Business Hub rule
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.06)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
