import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        text: '#333333',
        'sub-text': '#666666',
        'warm-gray': '#eceae5',
      },
      fontFamily: {
        serif: ['var(--font-noto-serif-jp)', 'serif'],
        garamond: ['var(--font-eb-garamond)', 'serif'],
        sans: ['var(--font-noto-sans-jp)', 'sans-serif'],
        lato: ['var(--font-lato)', 'sans-serif'],
      },
      screens: {
        'tablet': { max: '768px' },
        'mobile': { max: '480px' },
      },
      maxWidth: {
        'content': '1138px',
        'text': '660px',
      },
    },
  },
  plugins: [],
}
export default config
