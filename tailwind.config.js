/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          500: '#6366f1',
          600: '#4f46e5',
          700: '#3730a3',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(99, 102, 241, 0.35)',
      },
      borderRadius: {
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}
