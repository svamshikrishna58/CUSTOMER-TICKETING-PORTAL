/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Syne"', 'sans-serif'],
      },
      colors: {
        primary: { DEFAULT: '#5B5BD6', light: '#7B7BF8', dark: '#4040B0', muted: '#EEEEFF' },
        accent: { DEFAULT: '#E54D2E', light: '#FF7A61' },
        success: { DEFAULT: '#30A46C', light: '#DDFAEC' },
        warning: { DEFAULT: '#F5A524', light: '#FFF4D6' },
        danger: { DEFAULT: '#E54D2E', light: '#FFE0D9' },
        surface: { DEFAULT: '#F9F9FB', card: '#FFFFFF', border: '#E8E8F0' },
        ink: { DEFAULT: '#111118', muted: '#6B6B80', subtle: '#9898AA' },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.06)',
        glow: '0 0 0 3px rgba(91,91,214,0.15)',
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease forwards',
        'slide-in': 'slideIn 0.3s ease forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        slideIn: { '0%': { opacity: 0, transform: 'translateX(-12px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
      }
    },
  },
  plugins: [],
};
