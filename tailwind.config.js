/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#030D2E',
          royal: '#0A4DA2',
          navy: '#061D4A',
          amber: '#FF9E00',
          'amber-hover': '#E58E00',
          charcoal: '#0A0F1C',
          sky: '#38BDF8',
          lime: '#80C327',
        },
        surface: {
          white: '#FFFFFF',
          canvas: '#F8FAFC',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        heading: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(3, 13, 46, 0.08)',
        elevated: '0 22px 50px -14px rgba(3, 13, 46, 0.22)',
        amber: '0 10px 26px -6px rgba(255, 158, 0, 0.4)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
