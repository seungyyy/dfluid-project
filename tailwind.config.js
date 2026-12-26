/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          main: '#18a0fb',
          hover: '#087dc3'
        },
        gray: {
          card: '#ececec',
          slider: '#999999'
        },
        green: {
          valid: '#00c300'
        },
        red: {
          invalid: '#ff6633'
        }
      },
      fontFamily: {
        'exo-2': 'var(--font-exo-2)',
        montserrat: 'var(--font-montserrat)'
      }
    }
  },
  plugins: []
};
