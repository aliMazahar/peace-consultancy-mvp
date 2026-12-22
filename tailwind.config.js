/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F2942',
          gold: '#C9A227',
          slate: '#334155',
          light: '#F8FAFC',
        },
      },
    },
  },
  plugins: [],
};
