/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        beige: {
          DEFAULT: 'var(--color-bg)',
          card: 'var(--color-bg-card)',
        },
        primary: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
        },
        border: 'var(--color-border)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['Space Mono', 'monospace'],
        matrix: ['Cinzel', 'serif'],
        tech: ['"Share Tech Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
