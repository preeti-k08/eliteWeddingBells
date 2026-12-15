/**
 * THEME TOKENS — from the reference eliteWeddingbells stylesheet
 * (oklch values converted to hex). The CSS variables in
 * src/styles/reference.css are the source of truth for the ported layout
 * classes; this file exposes the same palette to Tailwind utilities.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#5B1F86',
        border: '#E4DFE7',
        background: '#FFFFFF',
        secondary: '#F4E8FB',
        gold: '#C9A24A',
        lavender: '#E6D0F4',
        'muted-foreground': '#6D6A73',
        brand: { 50: '#F4E8FB', 100: '#EBD9F6', 200: '#DCC1EF', 500: '#7B34A8', 600: '#5B1F86', 700: '#45136A', 800: '#2E0B47' },
        accent: { 100: '#F3ECDD', 300: '#D9C294', 500: '#C3A56A', 600: '#A98B52' },
        ivory: { DEFAULT: '#FBF8F4', dark: '#F0E8F6' },
        ink: { DEFAULT: '#2A252E', soft: '#5E5A65', muted: '#8C8892', line: '#E4DFE7' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: { xs: ['0.875rem', '1.55'], sm: ['1rem', '1.65'] },
      boxShadow: { soft: '0 8px 28px rgba(42,37,46,0.07)' },
    },
  },
  plugins: [],
};
