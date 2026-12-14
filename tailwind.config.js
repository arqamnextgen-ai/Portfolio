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
        background: 'var(--background)',
        surface: 'var(--surface)',
        'surface-subtle': 'var(--surface-subtle)',
        foreground: 'var(--foreground)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: 'var(--surface-subtle)',
          foreground: 'var(--muted-foreground)',
        },
        subtle: 'var(--subtle-foreground)',
        violet: 'var(--secondary-accent)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 1px 2px rgba(20, 20, 19, 0.04)',
        'editorial-hover': '0 10px 30px -10px rgba(20, 20, 19, 0.08)',
        'editorial-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.45)',
      }
    },
  },
  plugins: [],
}
