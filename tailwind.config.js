/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Winday Data design system — values are CSS variables (RGB triplets)
        // defined in index.css for light / dark, so every utility flips theme.
        paper: 'rgb(var(--paper) / <alpha-value>)', // main page background
        surface: 'rgb(var(--surface) / <alpha-value>)', // container / card background
        chalk: 'rgb(var(--chalk) / <alpha-value>)', // secondary button / subtle fill
        ink: 'rgb(var(--ink) / <alpha-value>)', // primary text — use /60, /50 for muted
        accent: 'rgb(var(--accent) / <alpha-value>)', // botanical green accent
        'accent-warm': 'rgb(var(--accent-warm) / <alpha-value>)', // warm ochre accent
      },
      fontFamily: {
        display: ['Charter', '"Source Serif 4 Variable"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      borderColor: {
        DEFAULT: 'rgb(var(--ink) / 0.1)',
      },
      boxShadow: {
        // floating browser card shadow from the Figma hero
        float: '0px 28px 70px 0px rgba(0,0,0,0.14), 0px 14px 32px 0px rgba(0,0,0,0.10), 0px 0px 0px 1px rgba(38,37,30,0.10)',
        'float-sm': '0px 12px 30px 0px rgba(0,0,0,0.10), 0px 4px 10px 0px rgba(0,0,0,0.06), 0px 0px 0px 1px rgba(38,37,30,0.08)',
        soft: '0 1px 2px rgba(38,37,30,0.06), 0 1px 1px rgba(38,37,30,0.04)',
      },
      borderRadius: {
        card: '12px',
      },
      maxWidth: {
        shell: '1300px',
        prose: '810px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        pulseDot: 'pulseDot 1.8s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}
