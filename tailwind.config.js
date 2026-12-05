/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {

        primaria: "#2a6fa8",
      },
      fontFamily:{
        op_sans: ["Open Sans", "sans-serif"], 
      }
    },
  },
  plugins: [],
}