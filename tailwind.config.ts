import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf9ec',
          100: '#faf1cc',
          200: '#f4e09b',
          300: '#ecc85d',
          400: '#e3b030',
          DEFAULT: '#D4AF37',
          500: '#D4AF37',
          600: '#b8960c',
          700: '#96750d',
          800: '#7c5d11',
          900: '#694d14',
          950: '#3c2a06',
        },
        beige: {
          50:  '#fdfaf7',
          100: '#F5E6D3',
          200: '#ecd4b8',
          300: '#e0bc96',
          400: '#d09e6e',
          500: '#c0844d',
          600: '#a96c3c',
          700: '#8b5532',
          800: '#71442c',
          900: '#5d3926',
        },
        champagne: '#F7E7CE',
        ivory: '#FAFAF7',
        skin: '#FDEBD0',
        'brown-soft': '#8B6B4E',
        'brown-deep': '#2C1810',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        lato: ['Lato', 'Helvetica Neue', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F7E7CE 50%, #D4AF37 100%)',
        'skin-gradient': 'linear-gradient(135deg, #FDEBD0 0%, #F5E6D3 50%, #FAFAF7 100%)',
        'hero-gradient': 'linear-gradient(160deg, rgba(212,175,55,0.15) 0%, rgba(245,230,211,0.3) 40%, rgba(250,250,247,0.1) 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #2C1810 0%, #8B6B4E 100%)',
      },
      boxShadow: {
        'gold': '0 4px 24px rgba(212,175,55,0.25)',
        'gold-lg': '0 8px 48px rgba(212,175,55,0.35)',
        'luxury': '0 20px 60px rgba(44,24,16,0.12)',
        'card': '0 2px 20px rgba(44,24,16,0.08)',
        'glass': '0 8px 32px rgba(44,24,16,0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'glow': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212,175,55,0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
