/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        temple: {
          gold: '#D4AF37',
          saffron: '#FF9933',
          dark: '#1F2937',
        }
      }
    },
  },
  plugins: [],
}
