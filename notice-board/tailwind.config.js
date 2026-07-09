/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        board: "#EDE6D8",
        cork: "#C9A876",
        ink: "#2B2620",
        slate: "#5B564C",
        urgent: "#C0392B",
        exam: "#8E5A3C",
        event: "#3C6E71",
        general: "#7A7566",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "serif"],
        body: ["Helvetica Neue", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 6px rgba(43, 38, 32, 0.15), 0 1px 2px rgba(43, 38, 32, 0.1)",
      },
    },
  },
  plugins: [],
};
