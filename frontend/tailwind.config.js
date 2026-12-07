/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#00853F', dark: '#0B5D2E', light: '#E6F4EA' },
        sun: { DEFAULT: '#F5B700', dark: '#C99500' },
        earth: { DEFAULT: '#C8452B' },
        sand: '#FBF6EC',
        night: '#10241A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
