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
        primary: '#0d6efd',
        'primary-dark': '#1f6feb',
        'bg-light': '#ffffff',
        'bg-dark': '#121212',
        'text-light': '#212529',
        'text-dark': '#f1f1f1',
        'heading-light': '#004080',
        'heading-dark': '#66b2ff',
        'card-light': '#f8f9fa',
        'card-dark': '#1e1e1e',
        'glow': '#58a6ff',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 15px #58a6ff, 0 0 30px #58a6ff',
        'glow-hover': '0 0 25px #58a6ff, 0 0 50px #58a6ff',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%': { boxShadow: '0 0 20px #58a6ff' },
          '50%': { boxShadow: '0 0 0px #58a6ff, 0 0 60px #58a6ff' },
          '100%': { boxShadow: '0 0 20px #58a6ff' },
        }
      }
    },
  },
  plugins: [],
}