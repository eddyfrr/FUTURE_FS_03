/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfaf5',
          100: '#faf3e7',
          200: '#f4e7cf',
          300: '#ecd7ae',
        },
        coffee: {
          50: '#f5efe6',
          100: '#e5d3b3',
          200: '#c8a878',
          300: '#a17a4e',
          400: '#7a5631',
          500: '#5b3d22',
          600: '#3f2a17',
          700: '#2a1c10',
          800: '#1b110a',
        },
        terra: {
          400: '#d97757',
          500: '#c45a3a',
          600: '#a04527',
        },
        sage: {
          400: '#7a9272',
          500: '#56735a',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
