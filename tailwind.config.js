/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        tide: "rgb(var(--color-tide) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)",
        ember: "rgb(var(--color-ember) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)"
      },
      boxShadow: {
        panel: "0 18px 48px rgba(24, 33, 50, 0.08)"
      }
    }
  },
  plugins: []
};
