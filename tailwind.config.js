/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable manual dark mode toggle
  theme: {
    extend: {
      colors: {
        'math-blue': '#0f172a', 
        'brand-blue':'#275DAD',   // Deep Slate Blue (Light Mode Primary)
        'math-dark': '#020617',    // Deep Midnight (Dark Mode Background)
        'math-teal': '#0d9488',    // Teal Accent
        'accent-gold': '#f59e0b',  // Gold Accent
        'navy-700': '#1e293b',     // Card Background (Dark)
        'navy-800': '#0f172a',     // Darker Background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'math-grid': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm1 1h38v38H1V1z' fill='%2364748b' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
