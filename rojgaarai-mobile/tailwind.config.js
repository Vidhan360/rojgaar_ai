/** @type {import('tailwindcss').Config} */

module.exports = {
  presets: [require("nativewind/preset")],

  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#0F172A",
        background: "#F8FAFC",
        surface: "#FFFFFF",
        border: "#E2E8F0",
        text: "#0F172A",
        muted: "#64748B",
        success: "#22C55E",
        danger: "#EF4444",
      },
    },
  },

  plugins: [],
};