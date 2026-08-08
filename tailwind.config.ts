import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#0A0A0A",
        card: "#0A0A0C",
        border: "rgba(255,255,255,0.08)",
        accent: {
          DEFAULT: "#2563EB",
          light: "#38BDF8",
        },
        foreground: "rgba(255,255,255,0.92)",
        muted: "rgba(255,255,255,0.65)",
        "muted-dark": "rgba(255,255,255,0.4)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)",
        "radial-fade": "radial-gradient(circle at 50% 0%, rgba(37,99,235,0.15), transparent 60%)",
        "mesh": "radial-gradient(at 20% 20%, rgba(37,99,235,0.20) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(56,189,248,0.15) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(37,99,235,0.10) 0px, transparent 50%)",
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "marquee": "marquee 40s linear infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "dash": "dash 1.4s linear infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.15)" },
        },
        dash: {
          to: { strokeDashoffset: "-24" },
        },
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
