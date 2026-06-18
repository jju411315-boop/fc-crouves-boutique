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
        club: {
          red: "#d90429",
          dark: "#111827",
          ink: "#1f2937",
          line: "#e5e7eb",
          soft: "#fff1f2"
        }
      },
      boxShadow: {
        premium: "0 18px 60px rgba(17, 24, 39, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
