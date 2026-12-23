/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0066CC',
          dark: '#003D82',
          light: '#E8F0FF',
          accent: '#0052A3',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
};
