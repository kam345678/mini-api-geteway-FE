/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0E17',
        surface: '#121826',
        'surface-2': '#182034',
        border: '#232C42',
        ink: '#E8ECF5',
        muted: '#8A93AC',
        allow: '#34D399',
        block: '#F0654F',
        tag: {
          auth: '#7C9CFF',
          payment: '#FFC163',
          user: '#7DD3E8',
          order: '#C792EA',
          product: '#8CE68F',
          admin: '#FF8FA3',
          general: '#9AA5C2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(-16px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        stamp: {
          '0%': { transform: 'scale(1.6) rotate(-8deg)', opacity: '0' },
          '60%': { transform: 'scale(0.95) rotate(-8deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-8deg)', opacity: '1' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.4s ease-out',
        'pulse-dot': 'pulse-dot 1.6s ease-in-out infinite',
        stamp: 'stamp 0.35s ease-out',
      },
    },
  },
  plugins: [],
};
