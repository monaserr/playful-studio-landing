/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF6E9",
        ink: "#191926",
        coral: "#FF5C38",
        popyellow: "#FFC531",
        popteal: "#00B8A9",
        poppink: "#FF8FAB",
        popblue: "#4361EE",
      },
      fontFamily: {
        chunky: ['"Arial Black"', '"Avenir Next"', "system-ui", "sans-serif"],
        body: ['"Avenir Next"', '"Segoe UI"', "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: { pop: "28px" },
      boxShadow: {
        pop: "0 5px 0 #191926",
        "pop-lg": "0 8px 0 #191926",
      },
    },
  },
  plugins: [],
};
