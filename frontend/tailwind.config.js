/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        foreground: "#fafafa",
        border: "#27272a",
        card: "#18181b",
        brand: {
          teal: "#0d9488",
          cyan: "#06b6d4",
          violet: "#7c3aed",
          indigo: "#6366f1",
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        'glow-pulse': 'glow 8s infinite alternate',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        glow: {
          '0%': { transform: 'scale(1) translate(0px, 0px)', opacity: '0.4' },
          '50%': { transform: 'scale(1.2) translate(15px, -20px)', opacity: '0.8' },
          '100%': { transform: 'scale(0.9) translate(-10px, 10px)', opacity: '0.4' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
