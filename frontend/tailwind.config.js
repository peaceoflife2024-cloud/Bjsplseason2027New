/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#070B3B",
        royal: "#5b50c9",
        skybjs: "#8BD8F5",
        ink: "#142B45"
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Devanagari", "sans-serif"]
      }
    }
  },
  plugins: []
};
