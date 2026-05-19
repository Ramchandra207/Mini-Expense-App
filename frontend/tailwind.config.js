/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca' },
      },
      boxShadow: { soft: '0 10px 30px -10px rgba(0,0,0,0.15)' },
    },
  },
  plugins: [],
};
