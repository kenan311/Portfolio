/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050507",
        "ink-soft": "#0c0d12",
        frost: "rgba(255, 255, 255, 0.08)",
        line: "rgba(255, 255, 255, 0.12)",
        coral: "#ff6f61",
        mint: "#45f0c2",
        gold: "#f8c35b",
        electric: "#72a7ff",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(69, 240, 194, 0.16)",
        "gold-glow": "0 0 60px rgba(248, 195, 91, 0.14)",
        "coral-glow": "0 0 60px rgba(255, 111, 97, 0.14)",
      },
      backgroundImage: {
        "mesh-dark":
          "linear-gradient(135deg, rgba(255,111,97,0.16), transparent 32%), linear-gradient(215deg, rgba(69,240,194,0.14), transparent 28%), linear-gradient(315deg, rgba(248,195,91,0.12), transparent 36%), linear-gradient(180deg, #050507 0%, #0c0d12 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
        floatGrid: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(1deg)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.28" },
          "50%": { opacity: "0.72" },
        },
      },
      animation: {
        shimmer: "shimmer 2.6s ease-in-out infinite",
        floatGrid: "floatGrid 10s ease-in-out infinite",
        pulseLine: "pulseLine 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
