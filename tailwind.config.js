/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    fontFamily: {
      sans: ["Titillium Web", "sans-serif"],
    },
    extend: {
      colors: {
        orange: {
          DEFAULT: "#F05E7B",
        },
      },
    },
  },
  plugins: [],
}
