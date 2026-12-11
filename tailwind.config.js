/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        secondary: {
          50: '#f8f7ff',
          100: '#f3f0ff',
          200: '#ede9fe',
          300: '#e0d9ff',
          400: '#cfc9ff',
          500: '#bfb0ff',
          600: '#a28bfa',
          700: '#8b5cf6',
          800: '#7c3aed',
          900: '#6d28d9',
        },
        accent: {
          50: '#e0ffff',
          100: '#a0ffff',
          200: '#5fffff',
          300: '#00ffff',
          400: '#00f0ff',
          500: '#00e5ff',
          600: '#00d4ff',
          700: '#00c3ff',
          800: '#00a3d9',
          900: '#0080b3',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #7c3aed 0%, #2d1b69 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #8b5cf6 0%, #581c87 100%)',
        'gradient-accent': 'linear-gradient(135deg, #00d4ff 0%, #0080b3 100%)',
        'gradient-vortex': 'conic-gradient(from 0deg at 50% 50%, #7c3aed, #00d4ff, #2d1b69, #7c3aed)',
        'gradient-neon': 'linear-gradient(90deg, #00d4ff, #ff006e, #00d4ff)',
        'gradient-dark': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(124, 58, 237, 0.5)',
        'glow-accent': '0 0 20px rgba(0, 212, 255, 0.5)',
        'glow-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'glow-lg': '0 0 40px rgba(124, 58, 237, 0.4)',
        'lift': '0 20px 40px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spin-reverse 25s linear infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
    },
  },
  plugins: [],
}

