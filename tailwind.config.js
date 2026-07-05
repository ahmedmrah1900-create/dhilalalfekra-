/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        "paper-alt": "#F7F5F0",
        ink: "#1A1D26",
        "ink-dim": "#33384A",
        "ink-soft": "rgba(26,29,38,0.62)",
        gold: "#8A6A12",
        "gold-dim": "#B8941F",
        teal: "#3E6B78"
      },
      fontFamily: {
        display: ["'Aref Ruqaa'", "serif"],
        body: ["'Tajawal'", "sans-serif"],
        meta: ["'Cairo'", "sans-serif"]
      }
    }
  },
  plugins: []
};
