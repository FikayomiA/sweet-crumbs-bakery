/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F3EBDC',
          300: '#EADDC4',
        },
        caramel: {
          100: '#F7E8D0',
          200: '#EFD3A8',
          300: '#E3B678',
          400: '#D69A4E',
          500: '#C77F33',
          600: '#A96424',
        },
        cocoa: {
          200: '#D8C3B2',
          300: '#BC9B82',
          400: '#9A7157',
          500: '#7A523A',
          600: '#5F3D2A',
          700: '#482D1E',
          800: '#33200F',
          900: '#231508',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7xl-2': '80rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
