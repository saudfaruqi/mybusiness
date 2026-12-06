// Design tokens. The palette is the brand palette, given names so pages stop
// hard-coding hex values. Do not add new hues here without a brand decision.
// Brand colours (7 Dec 2026): two colours, blue and cream. "brass" is the cream accent used on blue;
// on white, accents and buttons use the deep navy (brand-deep). The old
// bright amber/yellow was retired as too promotional for an advisory broker;
// brass is the one accent for buttons, highlights and underlines.
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0057C2",
          dark: "#003E8A",
          deep: "#00214D",
          light: "#2A80E8",
          soft: "#E0ECFB",
        },
        brass: {
          DEFAULT: "#F0EDD5",
          dark: "#FFFFFF",
          soft: "#F6F3E6",
        },
        ink: {
          DEFAULT: "#1A1A2E",
          muted: "#4A4A5E",
          subtle: "#6B6B7B",
        },
        cream: "#F0EDD5",
        // Warm off-white for light sections, so pages are not blue on blue.
        sand: "#F6F2E8",
        paper: "#F5F5F2",
        line: "#E5E5E0",
        energy: { DEFAULT: "#00805C", soft: "#ECFDF5" },
        waste: { DEFAULT: "#B5500F", soft: "#FFF7ED" },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display sizes: one class scales from phone to desktop.
        "display-xl": ["clamp(2.1rem, 5.5vw + 0.5rem, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(1.75rem, 3.6vw + 0.5rem, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.4rem, 2.2vw + 0.6rem, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,26,46,0.04), 0 8px 24px -12px rgba(26,26,46,0.12)",
        lift: "0 2px 4px rgba(26,26,46,0.04), 0 24px 48px -20px rgba(0,62,138,0.35)",
        glow: "0 24px 60px -18px rgba(0,62,138,0.45)",
      },
      maxWidth: {
        site: "76rem",
      },
      keyframes: {
        "float-slow": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgba(0,128,92,0.5)" },
          "100%": { boxShadow: "0 0 0 10px rgba(0,128,92,0)" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "pulse-dot": "pulse-dot 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
};
