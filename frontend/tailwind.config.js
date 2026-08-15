/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F4ECE0',
          300: '#E8DCCB',
          400: '#D6C4AD',
          500: '#C2AC8F',
          600: '#9E886D',
          700: '#75634E',
          800: '#4D4032',
          900: '#2A221A',
        },
        cyber: {
          bg: '#080A10',
          card: '#0F1322',
          cardHover: '#161C33',
          border: 'rgba(99, 102, 241, 0.2)',
          accent: '#6366F1',
          cyan: '#06B6D4',
          violet: '#8B5CF6',
          pink: '#EC4899',
        },
        luxury: {
          bg: '#FAF7F2',
          surface: '#FFFDF9',
          surface2: '#F4EFE6',
          border: 'rgba(180, 145, 100, 0.25)',
          gold: '#C59B27',
          amber: '#D97706',
          dark: '#1C1E24',
          subtext: '#575F6E'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
        display: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'gradient-x': 'gradientX 15s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cyber-grid': 'linear-gradient(to right, rgba(99, 102, 241, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.07) 1px, transparent 1px)',
        'cream-grid': 'linear-gradient(to right, rgba(140, 110, 80, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 110, 80, 0.06) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}
