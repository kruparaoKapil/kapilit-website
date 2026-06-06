/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./app/components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand: navy (kapil/solutions) + red (IT) from the logo
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#EEF2F8",
          100: "#D6E0EE",
          200: "#AEC2DC",
          300: "#7E9CC4",
          400: "#4E72A3",
          500: "#2E4F82",
          600: "#1C3A66",
          700: "#122A4D",
          800: "#0B1F3A",
          900: "#06142A",
          950: "#030B18",
        },
        brand: {
          // Kapil IT red
          DEFAULT: "#E5322D",
          50: "#FDECEC",
          100: "#FAD2D1",
          200: "#F5A6A3",
          300: "#EF7975",
          400: "#EA524D",
          500: "#E5322D",
          600: "#C21F1B",
          700: "#931714",
          800: "#64100E",
          900: "#360807",
        },
        ink: "#0B1F3A",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
        sans: ["var(--font-opensans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(11, 31, 58, 0.12)",
        card: "0 12px 40px -12px rgba(11, 31, 58, 0.18)",
        glow: "0 0 40px -8px rgba(229, 50, 45, 0.45)",
        "navy-glow": "0 20px 60px -20px rgba(11, 31, 58, 0.5)",
      },
      backgroundImage: {
        "grid-navy":
          "linear-gradient(to right, rgba(11,31,58,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,58,0.06) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(229,50,45,0.18), transparent), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(46,79,130,0.25), transparent)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
