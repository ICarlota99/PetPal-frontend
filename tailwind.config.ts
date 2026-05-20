import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#22BF8A",
        "primary-dark": "#0F5E49",
        secondary: "#F6EACB",
        cream: "#FFFFE8",
        dark: "#373331",
      },
      fontFamily: {
        display: ["var(--font-atma)", "serif"],
        body: ["var(--font-nunito)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
