/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f8f6',
          100: '#e8eae5',
          200: '#d1d5cb',
          300: '#b0b8a7',
          400: '#8a9479',
          500: '#6b7961',
          600: '#34495E',
          700: '#2a3a4d',
          800: '#233041',
          900: '#1e2937',
        },
        secondary: {
          50: '#fefcf0',
          100: '#fef7db',
          200: '#fdedb7',
          300: '#fbdc88',
          400: '#f8c556',
          500: '#F1C40F',
          600: '#e6b800',
          700: '#c19a02',
          800: '#9d7b06',
          900: '#826509',
        },
        gray: {
          50: '#FDF6E3',
          100: '#f5ede1',
          200: '#E0D8C8',
          300: '#cabfac',
          400: '#a8998a',
          500: '#8a7968',
          600: '#6d614f',
          700: '#574d3f',
          800: '#463c32',
          900: '#3a3028',
        },
        neutral: {
          50: '#FDF6E3',
          100: '#f5ede1',
          200: '#E0D8C8',
          300: '#cabfac',
          400: '#a8998a',
          500: '#8a7968',
          600: '#6d614f',
          700: '#574d3f',
          800: '#463c32',
          900: '#3a3028',
        }
      },
      fontFamily: {
        'sans': ['System', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
