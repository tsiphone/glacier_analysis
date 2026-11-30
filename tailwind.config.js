/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        noir: {
          950: '#050506',
          900: '#0a0b0d',
          850: '#111317',
          800: '#181b20',
          700: '#252932',
        }
      },
      boxShadow: {
        'hud': '0 0 24px rgba(226, 232, 240, 0.08), inset 0 0 12px rgba(255, 255, 255, 0.04)',
        'hud-strong': '0 0 32px rgba(255, 255, 255, 0.14), inset 0 0 16px rgba(255, 255, 255, 0.06)',
      }
    },
  },
  plugins: [],
}
