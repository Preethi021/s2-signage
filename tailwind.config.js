/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        s2: {
          black: '#0a0a0a',
          panel: '#141414',
          border: '#262626',
          yellow: '#F2B705',
          yellowDark: '#D69E00',
        },
      },
      fontFamily: {
        display: ['"Anton"', '"Archivo Black"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
