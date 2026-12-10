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
        background: '#F7F8F6',
        foreground: '#1E2421',
        primary: '#2C4A3E',
        'primary-hover': '#1F352C',
        secondary: '#76887D',
        muted: '#526058',
        accent: '#EBF0EC',
        border: '#E2E8E4',
        mist: '#C8D3CD',
      },
      fontFamily: {
        serif: ['var(--font-heading)', 'Georgia', 'serif'],
        display: ['var(--font-heading)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-glamour': 'linear-gradient(135deg, #F7F8F6 0%, #EBF0EC 50%, #FFFFFF 100%)',
        'gradient-sage': 'linear-gradient(135deg, #1F352C 0%, #2C4A3E 50%, #1F352C 100%)',
        'gradient-sage-light': 'linear-gradient(135deg, #EBF0EC 0%, #2C4A3E 100%)',
        'gradient-organic': 'linear-gradient(135deg, #EBF0EC 0%, #76887D 50%, #2C4A3E 100%)',
      },
      boxShadow: {
        'glow-sage': '0 0 40px rgba(118, 136, 125, 0.25)',
        'glow-sage-strong': '0 0 40px rgba(44, 74, 62, 0.18)',
        'glow-primary': '0 0 40px rgba(44, 74, 62, 0.2)',
        'card': '0 4px 20px rgba(30, 36, 33, 0.08)',
        'card-hover': '0 8px 40px rgba(30, 36, 33, 0.12)',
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
