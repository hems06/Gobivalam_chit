/** Centralised theme: brand colours come from the company logo / brief. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#075B24", 700: "#064d1f", 800: "#053f19", 900: "#032a11" },
        leaf: "#126B2D",
        gold: { DEFAULT: "#D4AF57", 300: "#E6CD8E", 600: "#A8832B", 700: "#876922" },
        ivory: { DEFAULT: "#F8F6E9", 200: "#F1EEDB", 300: "#E7E2C8" },
        ink: { DEFAULT: "#252B27", soft: "#4A524D" },
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif Tamil"', "Georgia", "serif"],
        sans: ["Manrope", '"Noto Sans Tamil"', "system-ui", "sans-serif"],
        tamil: ['"Noto Serif Tamil"', '"Noto Sans Tamil"', "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(7,91,36,0.18)",
        card: "0 1px 2px rgba(37,43,39,0.05), 0 18px 40px -20px rgba(7,91,36,0.25)",
        gold: "0 10px 24px -10px rgba(168,131,43,0.55)",
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, #D4AF57, transparent)",
      },
    },
  },
  plugins: [],
};
