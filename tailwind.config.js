/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: "#0B1F4D",
          light: "#12305E",
          dark: "#071433",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CE72",
          dark: "#A6841F",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
