import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          dark: "var(--color-bg-dark)",
        },
        ink: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
        },
        loom: {
          border: "var(--color-border-subtle)",
        },
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          subtle: "var(--color-primary-subtle)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          hover: "var(--color-secondary-hover)",
        },
        kantuta: {
          DEFAULT: "var(--color-kantuta)",
        },
        tertiary: {
          DEFAULT: "var(--color-tertiary)",
          accent: "var(--color-tertiary-accent)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        serif: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        niche: "var(--radius-niche)",
        pill: "var(--radius-pill)",
      },
      transitionTimingFunction: {
        loom: "var(--ease-loom)",
      },
      letterSpacing: {
        tightest: "-0.02em",
        craft: "0.1em",
        widest: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
