/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9",
        secondary: "#7c3aed",
        accent: "#f97316",
        background: "#f8fafc",
        foreground: "#334155",
      },
    },
  },
  plugins: [],
}; 