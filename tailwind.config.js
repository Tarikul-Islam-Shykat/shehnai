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
        muhibbi: {
          bronze: "#73543B",
          "bronze-dark": "#4A3525",
          "bronze-light": "#96755A",
          gold: "#C5A880",
          "gold-light": "#E8D8C3",
          ivory: "#FAF7F2",
          "ivory-card": "#FFFFFF",
          sand: "#F3ECE2",
          charcoal: "#1C1917",
          crimson: "#881A2B",
          sage: "#5A6B5C",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Cinzel", "Playfair Display", "Georgia", "serif"],
        display: ["Cinzel", "'Cormorant Garamond'", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        arabic: ["Amiri", "serif"],
      },
      animation: {
        "float-gentle": "floatGentle 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.8", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
      },
    },
  },
  plugins: [],
};
