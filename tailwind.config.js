/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fefcf3',
          100: '#fdf8e6',
          200: '#faf0cc',
          300: '#f6e7a8',
          400: '#f0d97a',
          500: '#e8c547',
          600: '#d4a72c',
          700: '#b08b23',
          800: '#8f6f23',
          900: '#775b22',
        },
        beige: {
          50: '#faf9f7',
          100: '#f4f2ed',
          200: '#e8e4d9',
          300: '#d9d2c0',
          400: '#c7bba1',
          500: '#b5a082',
          600: '#a08968',
          700: '#857155',
          800: '#6d5d49',
          900: '#5a4e3e',
        },
        lavender: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
