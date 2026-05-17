/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Lora', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#fdf9f3',
          100: '#f9f0e1',
          200: '#f2dfc0',
          300: '#e8c998',
          400: '#d9a96a',
          500: '#c98a42',
        },
        espresso: {
          50: '#f5f0eb',
          100: '#e8ddd1',
          200: '#ccb89e',
          300: '#a8886a',
          400: '#7a5c3c',
          500: '#4a3421',
          600: '#2d1f13',
          700: '#1a1008',
        },
        sage: {
          100: '#e8ede6',
          200: '#c9d8c3',
          300: '#8aab82',
          400: '#5a7d52',
        },
      },
    },
  },
  plugins: [],
}
