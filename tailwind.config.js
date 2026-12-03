/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07111f",
          900: "#0c1a2b",
          800: "#132538",
          700: "#1c3349",
          600: "#2a4a66",
        },
        mist: {
          50: "#f5f8fb",
          100: "#e8eef5",
          200: "#d5e0ec",
        },
        tide: {
          400: "#3ecfcf",
          500: "#1fadb0",
          600: "#17888b",
          700: "#146f72",
        },
        ember: {
          500: "#e36a3f",
          600: "#c9552d",
        },
      },
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        sans: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        lift: "0 18px 40px rgba(7, 17, 31, 0.12)",
        soft: "0 10px 30px rgba(7, 17, 31, 0.08)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease forwards",
        shimmer: "shimmer 8s ease infinite",
      },
    },
  },
  plugins: [],
};
