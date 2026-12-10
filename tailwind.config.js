/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#07080F',
        charcoal: '#0E101B',
        navy: '#121629',
        lavender: '#C4B5FD',
        electric: '#8B5CF6',
        neon: '#38BDF8',
      },
      boxShadow: {
        glow: '0 0 32px -6px rgba(139, 92, 246, 0.35)',
        'glow-blue': '0 0 28px -6px rgba(56, 189, 248, 0.3)',
      },
    },
  },
  plugins: [],
};
