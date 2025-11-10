/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["var(--font-archivo)", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f5fbff",
          100: "#e0f4ff",
          200: "#bfe7ff",
          300: "#99d6ff",
          400: "#4fb6ff",
          500: "#238fff",
          600: "#0567ff",
          700: "#004de0",
          800: "#003eb1",
          900: "#01307f"
        }
      },
      boxShadow: {
        highlight: "0 30px 60px -15px rgba(3, 115, 252, 0.35)"
      }
    }
  },
  plugins: []
};
