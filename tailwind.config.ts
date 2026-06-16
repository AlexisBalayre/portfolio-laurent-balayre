import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/assets/**/*.{js,ts,jsx,tsx,json,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#ece7df",
        muted: "#9a958c",
        gold: "#c9a24b",
        "gold-soft": "#e7c87e",
        surface: "#15171c",
        "surface-2": "#1c1f26",
        canvas: "#0c0d10",
        line: "rgba(201,162,75,0.22)",
      },
      boxShadow: {
        luxe: "0 30px 70px rgba(0,0,0,0.45)",
        "luxe-sm": "0 18px 40px rgba(0,0,0,0.35)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(.2,.7,.2,1) both",
        fadeIn: "fadeIn 1s ease-out both",
      },
    },
  },
  daisyui: {
    themes: [
      {
        luxe: {
          primary: "#c9a24b",
          "primary-content": "#0c0d10",
          secondary: "#e7c87e",
          "secondary-content": "#0c0d10",
          accent: "#c9a24b",
          "accent-content": "#0c0d10",
          neutral: "#15171c",
          "neutral-content": "#ece7df",
          "base-100": "#0c0d10",
          "base-200": "#15171c",
          "base-300": "#1c1f26",
          "base-content": "#ece7df",
          info: "#8fb8de",
          success: "#7fbf8f",
          warning: "#e7c87e",
          error: "#d98b7a",
          "--rounded-box": "0.9rem",
          "--rounded-btn": "999px",
        },
      },
    ],
  },
  plugins: [daisyui],
};

export default config;
