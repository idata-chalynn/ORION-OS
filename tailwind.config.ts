import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F4EF",
        ink: "#162033",
        muted: "#6E7787",
        line: "#E4E0D7",
        orion: "#2F62D0",
        champagne: "#C7A56A",
        panel: "#FCFBF8"
      },
      boxShadow: {
        soft: "0 14px 36px rgba(35, 43, 57, 0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
