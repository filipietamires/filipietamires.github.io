// Gera assets/site.css. Ver build/LEIA-ME.md
const tailwind = {};
tailwind.config = {
  theme: {
    extend: {
      colors: {
        olive: {
          950: '#1F1813',
          900: '#2E241C',
          800: '#45362A',
          700: '#5E4836',
          600: '#7B5E45',
          400: '#A88A70',
          300: '#C7AF97',
          200: '#E3D5C3',
          100: '#F2EADF',
          50:  '#FAF6F0'
        },
        gold: {
          700: '#8A6227',
          600: '#A0742E',
          500: '#B8893B',
          400: '#CFA45C',
          200: '#EBDAB6',
          100: '#F7EEDC'
        },
        cream: {
          DEFAULT: '#F8F3EA',
          light: '#FDFAF4',
          border: '#E9DECD'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
};
module.exports = { ...tailwind.config, content: ["./index.html"] };
