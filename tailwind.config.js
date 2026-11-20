/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#ff6b00', soft: '#ff8a33', deep: '#c24f00' },
        ink: { DEFAULT: '#0c0c0c', panel: '#141414', line: '#262626' }
      },
      fontFamily: { sans: ['Outfit', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 0 40px -8px rgba(255,107,0,.45)' }
    }
  },
  plugins: []
}
