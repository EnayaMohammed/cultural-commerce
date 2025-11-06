/** @type {import('tailwindcss').Types.Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: { 
          DEFAULT: '#2E8B57',    // Sea Green - Ethiopian green
          dark: '#228B22'
        },
        secondary: { 
          DEFAULT: '#D4AF37',    // Gold
          dark: '#B8860B'
        },
        accent: { 
          DEFAULT: '#8B4513',    // Saddle Brown
          dark: '#A0522D'
        },
        background: {
          DEFAULT: '#FAF3E0',    // Cream
          dark: '#1A1A1A'
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#2D2D2D'
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}