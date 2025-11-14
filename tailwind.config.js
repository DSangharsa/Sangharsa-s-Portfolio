/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-primary': '#aa0000',
        'red-active': '#fb0000',
        'red-deep': '#b60000',
        'neutral-900': '#050505',
        'neutral-800': '#0f0f0f',
      },
      fontFamily: {
        'jaini': ['Jaini', 'system-ui'],
        'playfair': ['Playfair Display', 'serif'],
        'playfair-sc': ['Playfair Display SC', 'serif'],
      },
    },
  },
  plugins: [],
}

