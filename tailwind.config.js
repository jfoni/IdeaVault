/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        ideavault_light: {
          "primary": "#2D5A27",       
          "secondary": "#D97706",     
          "accent": "#0F766E",        
          "neutral": "#1E293B",
          "base-100": "#FAF9F6",      
          "base-200": "#F1EFEA",      
          "base-300": "#E5E2DC",
          "info": "#0284C7",
          "success": "#16A34A",
          "warning": "#D97706",
          "error": "#DC2626",
        },
        ideavault_dark: {
          "primary": "#4ADE80",       
          "secondary": "#FBBF24",     
          "accent": "#2DD4BF",
          "neutral": "#0F172A",
          "base-100": "#121417",      
          "base-200": "#1B1E23",      
          "base-300": "#272B33",
          "info": "#38BDF8",
          "success": "#22C55E",
          "warning": "#F59E0B",
          "error": "#EF4444",
        },
      },
    ],
  },
}
