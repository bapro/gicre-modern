import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1d4ed8",
        accent: "#eab308",
        success: "#16a34a",
        danger: "#dc2626",

        hospital: {
          50: "#f5f8fc",
          100: "#eaf1fb",
          200: "#d9e3ef",
          500: "#29a3c7",
          700: "#1d429c",
          900: "#0f2f6f",
        },
      },
      boxShadow: {
        medical: "0 18px 50px rgba(15, 47, 111, 0.12)",
        soft: "0 8px 24px rgba(15, 47, 111, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
