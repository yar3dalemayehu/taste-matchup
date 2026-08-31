import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121212",
        surface: "#1B1B1E",
        surface2: "#232326",
        hairline: "#33322E",
        paper: "#F2EFE9",
        muted: "#9C9892",
        gold: "#E8B34A",
        teal: "#3FA796",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sleeve: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
