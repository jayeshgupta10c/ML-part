import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#6b8cc7",
          500: "#1e3a5f",
          600: "#162d4a",
          700: "#0f2035",
          800: "#091625",
          900: "#040e18",
          950: "#020a12",
        },
        emerald: {
          50:  "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        cream: {
          50:  "#fefdfb",
          100: "#faf8f4",
          200: "#f5f1ea",
          300: "#ede6d8",
          400: "#ddd0bc",
        },
        ink: {
          50:  "#f8f8f8",
          100: "#f0eff0",
          200: "#dddcde",
          300: "#c5c4c6",
          400: "#a3a1a5",
          500: "#7e7c80",
          600: "#5d5b5f",
          700: "#403e42",
          800: "#27252a",
          900: "#141217",
        },
      },

      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body:    ["var(--font-cabinet)",  "system-ui", "sans-serif"],
        mono:    ["var(--font-jetbrains)","Menlo", "monospace"],
      },

      boxShadow: {
        xs:    "0 1px 2px rgba(0,0,0,0.05)",
        sm:    "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
        DEFAULT:"0 2px 8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)",
        md:    "0 4px 16px rgba(0,0,0,0.10), 0 2px 4px rgba(0,0,0,0.04)",
        lg:    "0 10px 30px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.05)",
        xl:    "0 20px 50px rgba(0,0,0,0.15), 0 8px 16px rgba(0,0,0,0.06)",
        navy:  "0 4px 20px rgba(30,58,95,0.25)",
        green: "0 4px 20px rgba(16,185,129,0.25)",
        ring:  "0 0 0 3px rgba(30,58,95,0.20)",
        glow:  "0 0 0 3px rgba(16,185,129,0.20)",
      },

      borderRadius: {
        none:    "0",
        sm:      "4px",
        DEFAULT: "6px",
        md:      "8px",
        lg:      "12px",
        xl:      "16px",
        "2xl":   "20px",
        "3xl":   "28px",
        full:    "9999px",
      },

      animation: {
        "fade-up":    "fadeUp 0.5s ease both",
        "fade-in":    "fadeIn 0.4s ease both",
        "shimmer":    "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float":      "float 4s ease-in-out infinite",
      },

      keyframes: {
        fadeUp:  { from:{ opacity:"0", transform:"translateY(14px)" }, to:{ opacity:"1", transform:"translateY(0)" } },
        fadeIn:  { from:{ opacity:"0" }, to:{ opacity:"1" } },
        shimmer: { "0%":{ backgroundPosition:"200% 0" }, "100%":{ backgroundPosition:"-200% 0" } },
        float:   { "0%,100%":{ transform:"translateY(0)" }, "50%":{ transform:"translateY(-8px)" } },
      },
    },
  },
  plugins: [],
};

export default config;
