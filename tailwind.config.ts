import type { Config } from "tailwindcss";

/**
 * Winday Data — design tokens
 * Mirrors the Figma design system (Colors, Typography, Spacing & radius).
 * Primary text/near-black: sand-950. Brand: blue-600. Page bg: sand-50.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Primitives ----
        sand: {
          50: "#faf9f5",
          100: "#f5f4ef",
          150: "#f0eee9",
          200: "#e8e6e0",
          300: "#d6d3cb",
          400: "#b8b7b0",
          500: "#9b9a93",
          600: "#6e6d66",
          700: "#55534d",
          800: "#3a3a37",
          850: "#30302e",
          900: "#262624",
          950: "#1f1e1d",
        },
        blue: {
          50: "#f1f6fb",
          100: "#e9f0f8",
          200: "#cbddef",
          300: "#a5c3e1",
          400: "#7ba7d9",
          500: "#4c82bf",
          600: "#3670b2",
          700: "#2e5f9c",
          800: "#264d7f",
          900: "#1e3c63",
        },
        ochre: {
          100: "#f7efe0",
          200: "#eddcb9",
          300: "#e0c489",
          400: "#d9b36b",
          500: "#c79c4f",
          600: "#b5893c",
          700: "#916c2d",
          800: "#6e5122",
        },
        clay: {
          100: "#f8eae6",
          200: "#f0cfc6",
          300: "#e8ac9b",
          400: "#d98a73",
          500: "#c66b51",
          600: "#b4553f",
          700: "#914233",
          800: "#6d3227",
        },
        sage: {
          100: "#e7eee8",
          200: "#c9d9cc",
          300: "#a3bfa9",
          400: "#7ca085",
          500: "#628a6c",
          600: "#4e7358",
          700: "#3d5b45",
          800: "#2d4333",
        },
        plum: {
          100: "#f3eaf0",
          200: "#dec8d6",
          300: "#c9a5bc",
          400: "#a87a97",
          600: "#7c4a6b",
          700: "#633856",
        },
        // Status ramp of the current app DS — the "Active" tag in the product
        // demos uses fern so it matches the running app exactly.
        fern: {
          200: "#c6e7d2",
          600: "#277c4d",
          800: "#173f2b",
        },
        slate: {
          100: "#ebeef1",
          200: "#cad2d9",
          300: "#a9b5c0",
          400: "#8494a2",
          600: "#5b6b7c",
          700: "#485563",
        },
        // ---- Semantic (light) ----
        ink: {
          DEFAULT: "#1f1e1d", // text/primary
          secondary: "#6e6d66",
          muted: "#9b9a93",
          inverse: "#faf9f5",
        },
        brand: {
          DEFAULT: "#3670b2", // brand/solid
          hover: "#2e5f9c",
          subtle: "#e9f0f8",
          text: "#2e5f9c",
        },
        page: "#faf9f5",
        surface: {
          DEFAULT: "#faf9f5",
          raised: "#f5f4ef",
          hover: "#f0eee9",
          inset: "#e8e6e0",
        },
        inverse: "#1f1e1d",
        line: {
          subtle: "#e8e6e0",
          DEFAULT: "#d6d3cb",
          strong: "#b8b7b0",
        },
        success: { DEFAULT: "#4e7358", subtle: "#e7eee8" },
        warning: { DEFAULT: "#b5893c", subtle: "#f7efe0" },
        danger: { DEFAULT: "#b4553f", subtle: "#f8eae6" },
        info: { DEFAULT: "#3670b2", subtle: "#e9f0f8" },
        pacing: {
          nominal: "#3670b2",
          over: "#b5893c",
          under: "#b4553f",
          track: "#e8e6e0",
        },
        chart: {
          1: "#3670b2",
          2: "#b5893c",
          3: "#4e7358",
          4: "#b4553f",
          5: "#7c4a6b",
          6: "#5b6b7c",
          grid: "#e8e6e0",
          axis: "#9b9a93",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Charter", "Georgia", "serif"],
      },
      fontSize: {
        // Product UI scale (from DS Typography)
        caption: ["11px", { lineHeight: "16px" }],
        label: ["12px", { lineHeight: "16px", fontWeight: "500" }],
        body: ["14px", { lineHeight: "20px" }],
        title: ["15px", { lineHeight: "22px", fontWeight: "500" }],
        heading: ["18px", { lineHeight: "26px", fontWeight: "500" }],
        metric: ["26px", { lineHeight: "30px", letterSpacing: "-0.01em", fontWeight: "500" }],
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        full: "999px",
      },
      spacing: {
        // Base-4 scale aliases used by product components
        "0.5": "2px",
      },
      maxWidth: {
        content: "1200px",
        prose: "680px",
      },
      boxShadow: {
        // DS elevation: cards never carry a shadow. Only overlays/modals.
        overlay: "0 4px 16px -4px rgba(31,30,29,0.10), 0 2px 6px -2px rgba(31,30,29,0.08)",
        modal: "0 24px 64px -16px rgba(31,30,29,0.24), 0 8px 24px -8px rgba(31,30,29,0.12)",
        float: "0 2px 8px -2px rgba(31,30,29,0.06), 0 1px 2px rgba(31,30,29,0.04)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
