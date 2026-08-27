import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0f172a",
        "navy-light": "#1e293b",
        accent: "#2563eb",
        "accent-light": "#3b82f6",
        slate: {
          custom: "#64748b",
        },
        border: "#e2e8f0",
      },
    },
  },
  plugins: [],
};

export default config;
