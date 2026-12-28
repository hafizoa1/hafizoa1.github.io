/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "16px", md: "32px" } },
    screens: { sm: "640px", md: "768px", lg: "960px", xl: "1200px" },
    fontFamily: { primary: ['"Rubik Variable"', "Trebuchet MS", "sans-serif"] },
    extend: {
      colors: {
        primary: "#12356b",
        ink: "#171411",
        soft: "#555b66",
        mist: "#eef2f8",
        accent: { DEFAULT: "#ffc21a", hover: "#ffd257" },
        ring: "#00ff99",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
