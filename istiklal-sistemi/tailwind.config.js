/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        istiklal: {
          red: '#E3001B',
          dark: '#1F2937',
        }
      }
    },
  },
  plugins: [],
}