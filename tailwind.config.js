/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#a855f7", // Purple
        secondary: "#38bdf8", // Sky blue
        dark: "#0f0f0f",
        light: "#f5f5f5",
      },
    },
  },
  plugins: [],
};
