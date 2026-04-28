/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9eeff',
          200: '#b9e2ff',
          300: '#83d1ff',
          400: '#46baff',
          500: '#1a9cff',
          600: '#0b7fe6',
          700: '#0b64b8',
          800: '#0f558f',
          900: '#114875',
          950: '#0b2d4d',
        },
        mint: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
      },
      boxShadow: {
        soft: '0 12px 30px rgba(2, 8, 23, 0.08)',
        card: '0 10px 25px rgba(2, 8, 23, 0.08)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 550ms ease-out both',
      },
    },
  },
  plugins: [],
}

