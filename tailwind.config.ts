import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Glamorous beauty palette
        primary: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d9',
          300: '#f4a9ba',
          400: '#ed7694',
          500: '#e14d73',
          600: '#cd2d5a',
          700: '#ac2149',
          800: '#8f1e40',
          900: '#7a1d3b',
          950: '#440b1c',
        },
        // Rose gold accent
        'rose-gold': {
          50: '#fef7f5',
          100: '#fdeee9',
          200: '#fbdcd3',
          300: '#f7c1b1',
          400: '#f19d84',
          500: '#e87a5c',
          600: '#d45a3b',
          700: '#b2472d',
          800: '#933d29',
          900: '#7a3727',
          950: '#421910',
        },
        // Blush pink
        blush: {
          50: '#fdf4f6',
          100: '#fceaef',
          200: '#f9d5df',
          300: '#f5b2c5',
          400: '#ee85a2',
          500: '#e35c81',
          600: '#cf3c62',
          700: '#ae2d4e',
          800: '#912944',
          900: '#7b263d',
          950: '#44101e',
        },
        // Luxe neutrals
        cream: '#faf8f5',
        champagne: '#f7f3eb',
        charcoal: '#2d2d2d',
        noir: '#1a1a1a',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-glamour': 'linear-gradient(135deg, #fdf2f4 0%, #fceaef 50%, #f7f3eb 100%)',
        'gradient-gold': 'linear-gradient(135deg, #f7c1b1 0%, #e87a5c 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
