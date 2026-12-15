/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F7F1E5',
          200: '#EDE1CA',
          300: '#DEC9A6',
        },
        chai: {
          50: '#FBF5EE',
          100: '#F4E5D2',
          200: '#E5C49E',
          300: '#D49E65',
          400: '#C47B35',
          500: '#A45A23',
          600: '#844219',
          700: '#643014',
          800: '#45200E',
          900: '#2A1308',
          950: '#180A04',
        },
        cardamom: {
          500: '#4C6B4A',
          600: '#3B543A',
          700: '#2A3E2A',
        },
        saffron: {
          400: '#F0B43B',
          500: '#DF941A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
