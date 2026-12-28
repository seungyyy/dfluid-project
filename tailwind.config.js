/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: {
          text: 'rgba(0,0,0,0.8)',
          filter: 'rgba(0,0,0,0.5)',
          bg_overlay: 'rgba(0,0,0,0.5)',
          bg_text: 'rgba(255,255,255,0.8)',
          bg_sub: 'rgba(255,255,255,0.6)',
          hr: 'rgba(255,255,255,0.5)',
          input_bg: 'rgba(255,255,255,0.1)'
        },
        blue: {
          link: '#18a0fb',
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
