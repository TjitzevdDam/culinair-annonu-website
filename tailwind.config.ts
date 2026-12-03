import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Lichte, warme basis. "charcoal" is de achtergrond, "cream" de tekstkleur.
        gold: {
          DEFAULT: "#A27648",
          light: "#B88A5B",
          dark: "#83592F",
        },
        cream: {
          DEFAULT: "#1F1A15",
          dark: "#3A322A",
        },
        charcoal: {
          DEFAULT: "#F8F4EE",
          light: "#EFE8DD",
          mid: "#E4DACB",
        },
        ink: "#1F1A15",
        // Donkere secties (foto-headers, footer)
        night: {
          DEFAULT: "#16130F",
          light: "#211C17",
        },
        pearl: "#F8F4EE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.32em",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        soft: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "marquee": "marquee 40s linear infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
