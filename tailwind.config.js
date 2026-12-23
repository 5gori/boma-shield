/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        asal: {
          sand: '#E8C39E',
          ochre: '#C17F3E',
          terracotta: '#A0522D',
          drygrass: '#B8A06A',
          sage: '#6B7F5A',
          earth: '#2C1810',
          deep: '#0F0C0A',
          dusk: '#3E2723',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
