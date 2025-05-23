/** @type {import('tailwindcss').Config} */

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary-color": "#3F414E",
        "secondary-color": "#A1A4B2",
        "tertiary-color": "#8E97FD",
        "quaternary-color": "#ffffff",
        "black-50": "#333242",
        "gray-50": "#F6F1FB",
        "gray-100": "#EBEAEC",
        "gray-150": "#F2F3F7",
        "gray-200": "#F5F5F9",
        "gray-250": "#E6E7F2",
        "gray-300": "#FBFAF8",
        "gray-350": "rgba(173, 184, 217, .15)",
        "blue-50": "#7583CA",
        "purple-50": "#03174C",
        "purple-100": "#03174D",
      },
      fontFamily: {
        helveticaneue: [
          "HelveticaNeue",
          "sans-serif",
        ],
        "helveticaneue-light": ["HelveticaNeue-Light", "sans-serif"],
        "helveticaneue-bold": ["HelveticaNeue-Bold", "sans-serif"],
      },
      fontSize: {
        xs: "11px",
        sm: "14px",
        md: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "28px",
        "4xl": "30px",
        "5xl": "34px",
      },
      borderRadius: {
        xl: "10px",
        "2xl": "18px",
        "4xl": "38px",
      },
    },
  },
  plugins: [],
};
