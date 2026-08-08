import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        card: 'var(--radius-card)',
        button: 'var(--radius-button)',
        input: 'var(--radius-input)',
        dialog: 'var(--radius-dialog)',
      },
      boxShadow: {
        glow: '0 12px 40px var(--shadow-glow)',
        critical: '0 12px 40px var(--shadow-critical)',
      },
      colors: {
        svitlo: {
          primary: 'var(--color-primary)',
          background: 'var(--color-background)',
          card: 'var(--color-card)',
          critical: 'var(--color-critical)',
          warning: 'var(--color-warning)',
          success: 'var(--color-success)',
          info: 'var(--color-info)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
