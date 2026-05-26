import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 60px -28px rgba(15, 23, 42, 0.35)",
      },
      colors: {
        ink: "#111827",
        muted: "#667085",
      },
    },
  },
  plugins: [],
};

export default config;
