import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        surface: "#F5F8FA",
        border: "#eaf0f5",
        accent: "#14B8C8",
        "accent-violet": "#12C7D9",
        success: "#38C92F",
        warning: "#F59E0B",
        danger: "#EF4444",
        "text-primary": "#061F4A",
        "text-muted": "#8a96a8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        DEFAULT: "4px",
        md: "4px",
        lg: "8px",
      },
      keyframes: {
        "gradient-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "gradient-pulse": "gradient-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
