import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1f2a2e",
        muted: "#647174",
        paper: "#fffdf8",
        mist: "#e9f5f1",
        teal: "#227c76",
        "teal-dark": "#155955",
        coral: "#f07f63",
        gold: "#d9a441",
      },
      boxShadow: {
        soft: "0 22px 60px rgba(31, 42, 46, 0.16)",
        card: "0 18px 44px rgba(31, 42, 46, 0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "PingFang SC",
          "Microsoft YaHei",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
