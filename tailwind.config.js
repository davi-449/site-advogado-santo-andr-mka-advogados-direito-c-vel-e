/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        legal: {
          navy: {
            DEFAULT: '#0C1428',
            light: '#14203D',
            dark: '#060A14',
            slate: '#1E293B',
          },
          gold: {
            DEFAULT: '#C5A880',
            light: '#E5C49A',
            dark: '#A6865A',
            bronze: '#8C6F47',
          },
          ice: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Manrope', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #0C1428 0%, #14203D 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C5A880 0%, #E5C49A 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.08) 100%)',
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'gold-glow': '0 4px 20px -2px rgba(197, 168, 128, 0.2)',
        'glass-shadow': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
