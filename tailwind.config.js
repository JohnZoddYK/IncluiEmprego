/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9ecff',
          200: '#b9dcff',
          300: '#8ec6ff',
          400: '#5aa9ff',
          500: '#2a8dff',
          600: '#1472e6',
          700: '#0e59b4',
          800: '#0e4a91',
          900: '#113f78',
        }
      },
      borderRadius: {
        '2xl': '1.25rem'
      },
      boxShadow: {
        soft: '0 6px 24px rgba(2,6,23,0.08)'
      }
    },
  },
  plugins: [],
}
