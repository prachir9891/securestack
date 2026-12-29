/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#0B2C53',
          royal: '#2472B8',
          navy: '#071E3A',
          amber: '#80C327',
          'amber-hover': '#6EB01B',
          charcoal: '#0B2C53',
          sky: '#58A7E6',
          lime: '#80C327',
          'lime-hover': '#6EB01B',
        },
        surface: {
          white: '#FFFFFF',
          canvas: '#F7FAFE',
          border: '#DCE7F3',
        },
      },
      fontFamily: {
        heading: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(11, 44, 83, 0.09)',
        elevated: '0 22px 50px -14px rgba(11, 44, 83, 0.22)',
        amber: '0 10px 26px -6px rgba(128, 195, 39, 0.42)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
