/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a1633',
        cobalt: { DEFAULT: '#1a56f0', dark: '#1240b8' },
        mist: '#f2f5fb',
      },
      boxShadow: {
        card: '0 1px 3px rgb(10 22 51 / .10)',
        lift: '0 18px 40px -12px rgb(10 22 51 / .28)',
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
