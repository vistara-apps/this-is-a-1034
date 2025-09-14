/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 14% 10%)',
        accent: 'hsl(170 70% 53%)',
        primary: 'hsl(204 70% 53%)',
        surface: 'hsl(220 14% 12%)',
        negative: 'hsl(0 60% 50%)',
        positive: 'hsl(100 60% 50%)',
        'text-primary': 'hsl(0 0% 98%)',
        'text-secondary': 'hsl(220 14% 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'elevated': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      }
    },
  },
  plugins: [],
}