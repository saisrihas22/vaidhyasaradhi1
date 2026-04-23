/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#fef9c3', // warm yellow
          DEFAULT: '#eab308', // primary yellow
          dark: '#ca8a04',
          blue: '#3b82f6', // medical blue
          green: '#22c55e', // medical green
        }
      }
    },
  },
  plugins: [],
}
