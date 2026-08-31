/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#6C5CE7", light: "#a29bfe", dark: "#4834d4" },
        secondary: "#00CEC9",
        dark: "#2d3436"
      }
    }
  },
  plugins: []
}
