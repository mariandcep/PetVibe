/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        'pet-primary': '#6B704F',
        'pet-dark': '#1a1a1a',
        'pet-gray': '#717171',
        'pet-bg': '#fcfcfc',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
     
      fontFamily: {
        sans: ['"League Spartan"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

