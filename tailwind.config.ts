import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#0E1E47", 950: "#060F26", 900: "#091430", 800: "#0E1E47", 700: "#17295C" },
        royal: { DEFAULT: "#1D3C8F", 500: "#2A4FB0", 100: "#E6ECF8" },
        brick: { DEFAULT: "#D42A1F", 600: "#B8221A", 50: "#FDECEA" },
        gold: { DEFAULT: "#F5B800", 600: "#D99F00", 100: "#FFF4D1" },
        zap: { DEFAULT: "#128C4A", 600: "#0E7A3F", 50: "#E8F6EE" },
        concrete: { 50: "#F6F5F2", 100: "#EDEBE6", 200: "#DDDAD3", 400: "#9C978C", 600: "#5F5B53", 800: "#2B2925" },
      },
      fontFamily: {
        sans: ['"Barlow"', "system-ui", "sans-serif"],
        display: ['"Barlow Condensed"', '"Barlow"', "sans-serif"],
      },
      borderRadius: { DEFAULT: "4px", md: "6px", lg: "8px" },
      boxShadow: {
        card: "0 1px 0 rgba(14,30,71,.06), 0 2px 10px -4px rgba(14,30,71,.12)",
        lift: "0 14px 34px -14px rgba(14,30,71,.4)",
      },
      keyframes: {
        "slide-in": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        pop: { "0%": { transform: "scale(1)" }, "50%": { transform: "scale(1.3)" }, "100%": { transform: "scale(1)" } },
      },
      animation: {
        "slide-in": "slide-in .25s cubic-bezier(.2,.8,.2,1)",
        "fade-in": "fade-in .2s ease-out",
        pop: "pop .35s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
