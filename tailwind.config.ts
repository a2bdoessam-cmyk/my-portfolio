import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F19",
        panel: "rgba(15, 23, 42, 0.66)",
        line: "rgba(148, 163, 184, 0.22)",
        electric: "#28D8FF",
        azure: "#2563EB",
        mint: "#34D399",
        violet: "#8B5CF6"
      },
      boxShadow: {
        glow: "0 0 40px rgba(40, 216, 255, 0.18)",
        sharp: "0 20px 80px rgba(0, 0, 0, 0.42)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "analytics-grid":
          "linear-gradient(rgba(40,216,255,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(40,216,255,.09) 1px, transparent 1px)",
        "premium-conic":
          "conic-gradient(from 180deg at 50% 50%, #28D8FF 0deg, #8B5CF6 115deg, #34D399 220deg, #28D8FF 360deg)"
      },
      keyframes: {
        pulseLine: {
          "0%, 100%": { opacity: ".36", transform: "scaleX(.72)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        floatSoft: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(420%)" }
        }
      },
      animation: {
        pulseLine: "pulseLine 3.8s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        floatSoft: "floatSoft 7s ease-in-out infinite",
        scan: "scan 7s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
