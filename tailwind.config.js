/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0f172a',
        'primary-saffron': '#f97316',
        'primary-green': '#15803d',
      }
    },
  },
  plugins: [],
}
