/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
      },
      colors: {
        brand: "#d00",
        "brand-hover": "#ff2626",
      },
      boxShadow: {
        brand: "0 6px 14px rgba(208,0,0,0.18)",
        "brand-strong": "0 8px 18px rgba(208,0,0,0.24)",
      },
    },
  },
  plugins: [],
};
