export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        game: {
          x:      "#f43f5e",
          o:      "#3b82f6",
          win:    "#22c55e",
          bg:     "#0f172a",
          card:   "#1e293b",
          border: "#334155",
          muted:  "#64748b",
        },
      },
      keyframes: {
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        scaleIn: { "0%": { transform: "scale(0.5)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
        wiggle:  { "0%,100%": { transform: "rotate(-3deg)" }, "50%": { transform: "rotate(3deg)" } },
        glow:    { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.5" } },
      },
      animation: {
        "fade-in":     "fadeIn 0.3s ease-in-out",
        "scale-in":    "scaleIn 0.25s cubic-bezier(0.175,0.885,0.32,1.275)",
        "wiggle":      "wiggle 0.3s ease-in-out",
        "glow":        "glow 1.5s ease-in-out infinite",
        "bounce-once": "bounce 0.5s ease 1",
      },
    },
  },
  plugins: [],
}