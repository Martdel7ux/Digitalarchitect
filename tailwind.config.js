/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#EFEEEA', // page background
        soft: '#F4F3EF', // chips, covers, icon wells
        ink: '#141413', // headings, dark cards
        muted: '#6B6A66', // body copy
        faint: '#9B9A95', // labels
        mint: '#E3F5E8', // availability chip
        leaf: '#1F9D4C', // availability dot
        forest: '#17642F', // availability text
      },
      borderRadius: {
        card: '32px',
      },
      maxWidth: {
        page: '1120px',
      },
    },
  },
  plugins: [],
};
