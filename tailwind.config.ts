import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#073B66",
          dark: "#052A4A",
          light: "#0B4F87",
        },
        borewell: {
          DEFAULT: "#087CC1",
          dark: "#066299",
          light: "#E6F3FB",
        },
        forest: {
          DEFAULT: "#16713C",
          dark: "#10552D",
          light: "#EAF5EE",
        },
        industrial: {
          bg: "#F4F7FA",
          border: "#DCE4EC",
          slate: "#475569",
          ink: "#0F172A",
        },
        accent: {
          DEFAULT: "#F28C28",
          hover: "#DC7A18",
          light: "#FFF4E8",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        telugu: ["var(--font-noto-telugu)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(7, 59, 102, 0.12)",
        "card-hover": "0 18px 40px -12px rgba(7, 59, 102, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
