/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a", // slate-900
        accent: "#38bdf8"   // sky-400
      }
    }
  },
  plugins: []
};
