/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080808',
          secondary: '#111111',
          card: '#171717',
        },
        accent: {
          primary: '#FF6B35',
          secondary: '#A855F7',
        },
        text: {
          primary: '#FFFFFF',
          muted: '#A1A1AA',
        },
        border: {
          subtle: 'rgba(255,255,255,0.12)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'accent-gradient': 'linear-gradient(135deg, #FF6B35 0%, #A855F7 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(255, 107, 53, 0.35)',
        'glow-purple': '0 0 40px -10px rgba(168, 85, 247, 0.35)',
      },
    },
  },
  plugins: [],
};
