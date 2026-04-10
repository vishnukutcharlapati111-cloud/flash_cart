/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0.4' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        flyCart: {
          '0%': { transform: 'translateX(50px)', opacity: '0' },
          '30%': { opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'translateX(-50px)', opacity: '0' },
        }
      },
      animation: {
        'slide-in-right': 'slideInRight 0.3s ease-out forwards',
        'fly-cart': 'flyCart 3s linear infinite',
      },
      colors: {
        "primary-green": "#0C831F",
        "primary-green-dark": "#0a6e1a",
        "secondary-yellow": "#F8CB46",
        "flashkart-red": "#e53935",
        "flashkart-red-dark": "#d32f2f",
        "flashkart-orange": "#FF6600",
        "bg-light": "#F5F5F5",
        "bg-dark": "#1a1a2e",
      },
    },
  },
  plugins: [],
}
