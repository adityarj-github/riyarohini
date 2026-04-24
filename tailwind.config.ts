import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08070d",
          900: "#0d0c14",
          800: "#15131e",
          700: "#221f30",
          600: "#312d44",
          500: "#4a455e",
        },
        brand: {
          pink: "#ff2e88",
          magenta: "#e31b6d",
          purple: "#8b5cf6",
          violet: "#7c3aed",
          gold: "#ffb800",
          amber: "#f59e0b",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-hero":
          "radial-gradient(60% 60% at 80% 20%, rgba(255,46,136,0.18) 0%, transparent 60%), radial-gradient(50% 60% at 10% 80%, rgba(139,92,246,0.18) 0%, transparent 60%)",
        "gradient-instagram":
          "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
        "gradient-brand":
          "linear-gradient(135deg, #ff2e88 0%, #8b5cf6 50%, #ffb800 100%)",
      },
      animation: {
        "marquee": "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
