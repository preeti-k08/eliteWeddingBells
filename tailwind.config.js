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
        primary: '#4F2F73',
        border: '#E4DFE7',
        background: '#FFFFFF',
        secondary: '#F0E8F6',
        gold: '#C3A56A',
        lavender: '#D8C8E5',
        'muted-foreground': '#6D6A73',
        brand: { 50: '#F0E8F6', 100: '#E6D9F1', 200: '#D2BFE4', 500: '#7B5A9E', 600: '#4F2F73', 700: '#3D2459', 800: '#241636' },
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
