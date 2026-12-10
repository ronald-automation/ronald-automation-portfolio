/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        ink: '#0F1E36',
        ember: '#D9531E',
        grid: '#CBD5E1',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        shell: '1200px',
      },
      boxShadow: {
        offset: '4px 4px 0 0 #0F1E36',
        'offset-ember': '4px 4px 0 0 #D9531E',
      },
    },
  },
  plugins: [],
}
