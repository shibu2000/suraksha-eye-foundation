/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyan: {
          50: '#f0fdff',
          100: '#e1fafe',
          200: '#baf3fc',
          300: '#7de7f7',
          400: '#38d4ee',
          500: '#14b8d4',
          600: '#0892ae',
          700: '#0b7490',
          800: '#0f5c74',
          900: '#134b61',
        },
        orange: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffd9a8',
          300: '#ffbf73',
          400: '#ff9633',
          500: '#ff7b0d',
          600: '#ed5f00',
          700: '#c44a03',
          800: '#9c3c0b',
          900: '#7c330d',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e5ebe5',
          200: '#ccd8cc',
          300: '#a7bda7',
          400: '#7d987d',
          500: '#5f785f',
          600: '#4c604c',
          700: '#3f4e3f',
          800: '#364036',
          900: '#2f372f',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};