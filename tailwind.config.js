/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Sora"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        martian: ['"Martian Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#07070f',
          900: '#0c0c1a',
          850: '#111124',
          800: '#161630',
          700: '#1e1e3f',
          600: '#2a2a52',
        },
        brand: {
          pink: '#ff2e88',
          blue: '#3fd7ff',
          purple: '#a855f7',
          green: '#39e6a5',
          yellow: '#ffcf4d',
        },
      },
      borderRadius: {
        card: '22px',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(0, 0, 0, 0.4)',
        glow: '0 8px 24px rgba(0, 0, 0, 0.4)',
        'glow-pink': '0 4px 16px rgba(255, 46, 136, 0.28)',
        'glow-cyan': '0 4px 16px rgba(63, 215, 255, 0.24)',
        'glow-purple': '0 4px 16px rgba(168, 85, 247, 0.24)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.4s ease-out both',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
