/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.html"],
  theme: {
    extend: {
      screens: {
        // Custom breakpoint for max-width 530px
        'max-530': { 'max': '530px' },
        // Optional: custom min-width version
        '530': '530px',
        'm-view': { 'max': '480' },
      },
    },
  },
  plugins: [],
}

