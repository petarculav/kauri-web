import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Kauri brand palette
        kauri: {
          white: '#FFFFFF',
          copper: '#B0641D',   // Warm brown/orange accent
          teal: '#A5BBBD',    // Primary teal
          dark: '#050A07',    // Very dark green/black
          navy: '#1D3461',    // Dark blue
          grey: '#2d2d2d',    // Dark grey for section backgrounds
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        headline: ['CocoBikeR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
