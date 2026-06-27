import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F172A',
          50:  '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        'g-blue': '#4285F4',
        'g-blue-light': '#EBF3FE',
        'cta-green': '#22C55E',
        'cta-green-light': '#F0FDF4',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':     '0 4px 6px -1px rgba(15,23,42,0.06), 0 2px 4px -1px rgba(15,23,42,0.04)',
        'card-lg':  '0 10px 15px -3px rgba(15,23,42,0.08), 0 4px 6px -2px rgba(15,23,42,0.04)',
        'card-xl':  '0 20px 25px -5px rgba(15,23,42,0.10), 0 10px 10px -5px rgba(15,23,42,0.04)',
        'blue':     '0 4px 14px rgba(66,133,244,0.30)',
        'green':    '0 4px 14px rgba(34,197,94,0.30)',
      },
      backgroundImage: {
        'hero-gradient':  'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0C1A3A 100%)',
        'blue-gradient':  'linear-gradient(135deg, #4285F4 0%, #2563EB 100%)',
        'green-gradient': 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
        'section-gradient': 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'count-up': 'countUp 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}

export default config
