import { type Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {},
      screens: {
        ml: "425px",
        mm: "375px",
        ms: "320px",
      },
    },
  },
  plugins: [],
};
export default config;
