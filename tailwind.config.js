export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#64748b",
        success: "#22c55e",
        danger: "#ef4444"
      },
      borderRadius: {
        xl: "12px"
      }
    }
  },
  plugins: []
}
