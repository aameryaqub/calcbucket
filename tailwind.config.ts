import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00152a',
          container: '#102a43',
          fixed: '#d1e4ff',
          'fixed-dim': '#b0c9e8',
        },
        'on-primary': {
          DEFAULT: '#ffffff',
          container: '#7a92b0',
          fixed: '#011d35',
          'fixed-variant': '#314863',
        },
        secondary: {
          DEFAULT: '#005fb0',
          container: '#559fff',
          fixed: '#d5e3ff',
          'fixed-dim': '#a6c8ff',
        },
        'on-secondary': {
          DEFAULT: '#ffffff',
          container: '#003568',
          fixed: '#001c3b',
          'fixed-variant': '#004787',
        },
        tertiary: {
          DEFAULT: '#001812',
          container: '#002f25',
          fixed: '#82f7d8',
          'fixed-dim': '#65dabc',
        },
        'on-tertiary': {
          DEFAULT: '#ffffff',
          container: '#1aa287',
          fixed: '#002019',
          'fixed-variant': '#005142',
        },
        surface: {
          DEFAULT: '#f7f9ff',
          dim: '#c1ddfb',
          bright: '#f7f9ff',
          variant: '#cee5ff',
          'container-lowest': '#ffffff',
          'container-low': '#edf4ff',
          container: '#e3efff',
          'container-high': '#d8eaff',
          'container-highest': '#cee5ff',
          tint: '#49607c',
        },
        'on-surface': {
          DEFAULT: '#001d32',
          variant: '#43474d',
        },
        outline: {
          DEFAULT: '#74777e',
          variant: '#c3c6ce',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': {
          DEFAULT: '#ffffff',
          container: '#93000a',
        },
        brand: {
          50: '#edf4ff',
          100: '#dbeafe',
          200: '#c1ddfb',
          500: '#1674d1',
          600: '#005fb0',
          800: '#102a43',
          900: '#00152a',
        },
        emerald: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#16a085',
          700: '#0f766e',
        },
      },
      fontFamily: {
        sans: ['var(--font-hanken)', 'Hanken Grotesk', 'system-ui', 'sans-serif'],
        headline: ['var(--font-manrope)', 'Manrope', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'monospace'],
        'body-md': ['var(--font-hanken)', 'Hanken Grotesk', 'sans-serif'],
        'headline-md': ['var(--font-manrope)', 'Manrope', 'sans-serif'],
        'headline-xl': ['var(--font-manrope)', 'Manrope', 'sans-serif'],
        'display-lg': ['var(--font-manrope)', 'Manrope', 'sans-serif'],
        'math-input': ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
        'math-display': ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0.25rem', // 4px
        sm: '0.125rem',     // 2px
        md: '0.375rem',     // 6px
        lg: '0.5rem',       // 8px
        xl: '0.75rem',      // 12px
        '2xl': '1rem',      // 16px
        full: '9999px',
      },
      spacing: {
        'space-xs': '0.25rem', // 4px
        'space-sm': '0.5rem',  // 8px
        'space-md': '1rem',    // 16px
        'space-lg': '1.5rem',  // 24px
        'space-xl': '2.5rem',  // 40px
        margin: '2rem',        // 32px
        'margin-sm': '1rem',   // 16px
        gutter: '1.5rem',      // 24px
        'gutter-sm': '1rem',   // 16px
      },
      boxShadow: {
        tactile: '0 2px 0 0 rgba(16, 42, 67, 0.08)',
        'tactile-pressed': '0 0 0 0 rgba(16, 42, 67, 0)',
        card: '0 1px 3px 0 rgba(16, 42, 67, 0.04)',
        elevated: '0 4px 12px -2px rgba(16, 42, 67, 0.08)',
        modal: '0 12px 28px -4px rgba(16, 42, 67, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
