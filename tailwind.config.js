/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F3ED', // Warm off-white/beige
        foreground: '#111827', // Crisp dark charcoal
        primary: {
          DEFAULT: '#34E0A1', // Vibrant Mint/Emerald
          hover: '#2BC98E',
        },
        secondary: {
          DEFAULT: '#F3E8FF', // Light purple for subtle accents
          foreground: '#7E22CE',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#111827',
        },
        muted: {
          DEFAULT: '#E5E7EB',
          foreground: '#6B7280',
        },
        destructive: {
          DEFAULT: '#EF4444',
          foreground: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 20px -5px rgba(52, 224, 161, 0.4)',
      }
    },
  },
  plugins: [],
}
