/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        fondo: "#08130d",
        panel: "#0f1f17",
        realce: "#183024",
        borde: "#26402f",
        tenue: "#a3bbad",
        verde: "#4ade80",
      },
      fontFamily: {
        sans: ["Barlow", "system-ui", "sans-serif"],
        titulo: ['"Barlow Condensed"', "Impact", "sans-serif"],
      },
    },
  },
  plugins: [],
};
