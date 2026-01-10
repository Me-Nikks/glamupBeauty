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
        // Blush Pink - Primary feminine color
        blush: {
          50: '#fef7f9',
          100: '#fce7f3',
          200: '#fbd5eb',
          300: '#f9b8dc',
          400: '#f590c5',
          500: '#ec6bad',
          600: '#db4b91',
          700: '#bf3574',
          800: '#9e2f5f',
          900: '#842b52',
          950: '#50122d',
        },
        // Deep Rose - Accent color
        rose: {
          50: '#fff1f3',
          100: '#ffe3e8',
          200: '#ffccd6',
          300: '#ffa1b4',
          400: '#ff6b8a',
          500: '#f93d66',
          600: '#e61b4d',
          700: '#c20f3c',
          800: '#9f1239', // Primary deep rose
          900: '#881337',
          950: '#4c0519',
        },
        // Gold Accent
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4af37', // Primary gold
          600: '#b8960c',
          700: '#a07c0b',
          800: '#845e10',
          900: '#713f12',
          950: '#422006',
        },
        // Luxe neutrals
        cream: '#fffbf7',
        champagne: '#fdf8f3',
        charcoal: '#2d2d2d',
        noir: '#1a1a1a',
        // Semantic colors
        primary: {
          50: '#fef7f9',
          100: '#fce7f3',
          200: '#fbd5eb',
          300: '#f9b8dc',
          400: '#f590c5',
          500: '#ec6bad',
          600: '#db4b91',
          700: '#bf3574',
          800: '#9e2f5f',
          900: '#842b52',
          950: '#50122d',
        },
      },
      fontFamily: {
        display: ['Italiana', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-glamour': 'linear-gradient(135deg, #fce7f3 0%, #fff1f3 50%, #fffbf7 100%)',
        'gradient-gold': 'linear-gradient(135deg, #d4af37 0%, #f0d78c 50%, #d4af37 100%)',
        'gradient-rose': 'linear-gradient(135deg, #fce7f3 0%, #9f1239 100%)',
        'gradient-blush-rose': 'linear-gradient(135deg, #fce7f3 0%, #f590c5 50%, #9f1239 100%)',
      },
      boxShadow: {
        'glow-pink': '0 0 40px rgba(252, 231, 243, 0.5)',
        'glow-gold': '0 0 40px rgba(212, 175, 55, 0.3)',
        'glow-rose': '0 0 40px rgba(159, 18, 57, 0.2)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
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
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
