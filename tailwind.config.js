/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0867e8',
          blueSoft: '#eaf3ff',
          text: '#111111',
          muted: '#5f6368',
          line: '#e3e6eb',
          panel: '#f5f5f6',
        },
      },
      boxShadow: {
        dropdown: '0 12px 30px rgba(15, 23, 42, 0.12)',
        modal: '0 24px 60px rgba(15, 23, 42, 0.24)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
