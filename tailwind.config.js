/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef1f7',
          100: '#d2d9e8',
          200: '#a6b2cf',
          300: '#7185ad',
          400: '#45597f',
          500: '#2b3f63',
          600: '#1f2f4c',
          700: '#17233f',
          800: '#101a30',
          900: '#0e1830',
        },
        oldglory: {
          300: '#c7413b',
          400: '#b22234',
          500: '#9e1b2a',
          600: '#7e1421',
        },
        parchment: {
          50:  '#fbf8f1',
          100: '#f4efe3',
          200: '#eae3d2',
          300: '#e1d8c3',
        },
        brass: '#9c7c3c',
      },
      fontFamily: {
        sans:    ['Public Sans', 'system-ui', 'sans-serif'],
        heading: ['Zilla Slab', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
