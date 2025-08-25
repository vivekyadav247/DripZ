/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'system-ui', 'sans-serif']
      },
      colors: {
        'fashion-primary': '#6a11cb',
        'fashion-secondary': '#2575fc',
        'fashion-accent': '#e9963a'
      }
    },
  },
  plugins: [],
}
