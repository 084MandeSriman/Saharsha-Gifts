/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep maroon-rose — headings, buttons, footer (matches reference screenshots)
        rosewood: {
          50: "#fdf2f5",
          100: "#fbe0e8",
          200: "#f5bdd0",
          300: "#ec8fac",
          400: "#df5c85",
          500: "#c93868",
          600: "#a92455",
          700: "#7a1740",
          800: "#5c1030",
          900: "#3d0a20",
          950: "#2a0716",
        },
        // Bright pink — CTAs, badges, accents
        pink: {
          50: "#fff0f5",
          100: "#ffe0ec",
          200: "#ffc2d9",
          300: "#ff94bd",
          400: "#f9639e",
          500: "#e63c7f",
          600: "#c92766",
          700: "#a11c51",
          800: "#7a1640",
          900: "#5c1130",
        },
        // Soft blush — page backgrounds
        blush: {
          DEFAULT: "#FDF1F4",
          deep: "#FBE3EA",
        },
        gold: {
          50: "#fdf9ee",
          100: "#faf0cf",
          200: "#f3dd9c",
          300: "#e9c363",
          400: "#dfab3f",
          500: "#c9982f",
          600: "#a97722",
          700: "#87591e",
          800: "#6f471f",
          900: "#5e3c1e",
        },
        ink: "#2a1018",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        script: ["'Dancing Script'", "cursive"],
        body: ["'Poppins'", "sans-serif"],
      },
      backgroundImage: {
        "rose-gradient": "linear-gradient(135deg, #ffe0ec 0%, #f9639e 60%, #a92455 100%)",
        "rosewood-fade": "linear-gradient(180deg, #3d0a20 0%, #7a1740 100%)",
      },
      boxShadow: {
        pink: "0 0 0 1px rgba(230,60,127,0.25), 0 10px 30px -10px rgba(61,10,32,0.35)",
        glow: "0 0 40px rgba(249,99,158,0.35)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        sparkle: {
          "0%,100%": { opacity: 0, transform: "scale(0.6)" },
          "50%": { opacity: 1, transform: "scale(1.1)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        heartbeat: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spinSlow 18s linear infinite",
        sparkle: "sparkle 2.2s ease-in-out infinite",
        fadeUp: "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        heartbeat: "heartbeat 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
