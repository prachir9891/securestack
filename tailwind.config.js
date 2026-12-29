/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B2C53',
          'navy-dark': '#061326',
          'navy-surface': '#0A1B33',
          'navy-card': '#0F2647',
          'navy-inset': '#14315B',
          'navy-light': '#1A4478',
          sky: '#58A7E6',
          'sky-soft': 'rgba(88, 167, 230, 0.14)',
          'sky-border': 'rgba(88, 167, 230, 0.35)',
          lime: '#80C327',
          'lime-dark': '#69A61B',
          'lime-soft': 'rgba(128, 195, 39, 0.14)',
          'lime-border': 'rgba(128, 195, 39, 0.38)',
        },
        surface: {
          canvas: '#061326',
          section: '#0A1B33',
          card: '#0F2647',
          muted: '#14315B',
          border: '#1E3E6B',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0, 0, 0, 0.45)',
        elevated: '0 22px 50px -14px rgba(0, 0, 0, 0.65)',
        glowLime: '0 10px 28px -6px rgba(128, 195, 39, 0.35)',
        glowSky: '0 10px 28px -6px rgba(88, 167, 230, 0.32)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
