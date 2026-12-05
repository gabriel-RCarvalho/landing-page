/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {

        main: "#11BE93",
        secondary: "#499CE4",
        black: "#13181A",
        white: "#F8F8F8",
        gray: "#546066",
      },
      fontFamily:{
        main: ["Albert Sans", "sans-serif"],
      }
    },
  },
  plugins: [],
}