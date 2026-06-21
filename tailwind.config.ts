import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17161d",
        paper: "#f6f4ee",
        violet: "#6d4aff",
        acid: "#c6ff4a"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(24, 20, 45, 0.10)",
        glow: "0 16px 50px rgba(109, 74, 255, 0.28)"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        rise: "rise .65s cubic-bezier(.2,.8,.2,1) both",
        shimmer: "shimmer 2.4s linear infinite"
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        rise: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } }
      }
    }
  },
  plugins: []
};

export default config;
