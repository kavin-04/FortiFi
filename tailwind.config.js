/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'security-dark': '#0f172a', // Slate 900
        'security-panel': '#1e293b', // Slate 800
        'accent': '#3b82f6', // Blue 500
        'primary': '#a78bfa', // Violet 400
        'danger': '#ef4444', // Red 500
        'security-light': '#e2e8f0', // Slate 200
        'security-muted': '#94a3b8', // Slate 400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Add Inter if you're using it
      }
    },
  },
  plugins: [],
}