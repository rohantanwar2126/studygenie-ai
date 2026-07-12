import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aqua: {
          50:  '#F0FDFF',
          100: '#E0F7FA',
          200: '#B2EBF2',
          300: '#80DEEA',
          400: '#4DD0E1',
          500: '#26C6DA',
          600: '#0891B2',
          700: '#0E7490',
          800: '#155E75',
          900: '#134E4A',
        },
        navy: {
          700: '#334155',
          750: '#1F2937',
          800: '#1E293B',
          850: '#111A2E',
          900: '#0F172A',
        }
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        aqua: "0 12px 40px rgba(8,145,178,.15)",
        glow: "0 0 15px rgba(38,198,218,0.5)",
      }
    }
  },
  plugins: [],
};

export default config;
