/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--fs-bg)',
        surface: 'var(--fs-surface)',
        card: 'var(--fs-card)',
        cardHover: 'var(--fs-card-hover)',
        accent: 'var(--fs-accent)',
        accentHover: 'var(--fs-accent-hover)',
        accentSecondary: 'var(--fs-accent-secondary)',
        text: 'var(--fs-text)',
        muted: 'var(--fs-text-muted)',
        success: 'var(--fs-success)',
        warning: 'var(--fs-warning)',
        danger: 'var(--fs-danger)',
        info: 'var(--fs-info)',
        border: 'var(--fs-border)',
      },
      fontFamily: {
        sans: ['var(--fs-font-sans)'],
        mono: ['var(--fs-font-mono)'],
      },
      borderRadius: {
        sm: 'var(--fs-radius-sm)',
        md: 'var(--fs-radius-md)',
        lg: 'var(--fs-radius-lg)',
      },
      boxShadow: {
        'fs-sm': 'var(--fs-shadow-sm)',
        'fs-md': 'var(--fs-shadow-md)',
      },
      transitionDuration: {
        fast: 'var(--fs-duration-fast)',
        base: 'var(--fs-duration-base)',
      },
    },
  },
  plugins: [],
};
