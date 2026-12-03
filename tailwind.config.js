/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#060913',
        navy: {
          950: '#070B14',
          900: '#0B1120',
          800: '#111A2E',
          700: '#1A2742',
        },
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          soft: '#60A5FA',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 4px 16px -4px rgba(15, 23, 42, 0.06)',
        'card-dark': '0 1px 2px 0 rgba(0, 0, 0, 0.35), 0 8px 24px -8px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
