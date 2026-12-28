/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-ssans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "mono"],
      },
      colors: {
        border: "var(--color-border, #e5e7eb)",
        input: "var(--color-input, #ffffff)",
        ring: "var(--color-ring, #3b82f6)",
        primary: "var(--color-primary, #3b82f6)",
        secondary: "var(--color-secondary, #6b7280)",
        success: "var(--color-success, #10b981)",
        warning: "var(--color-warning, #f59e0b)",
        error: "var(--color-error, #ef4444)",
        background: "var(--color-background, #ffffff)",
        foreground: "var(--color-foreground, #111111)",
        muted: "var(--color-muted, #6b7280)",
        accent: "var(--color-accent, #3b82f6)",
      },
      borderRadius: {
        sm: "var(--radius-sm, 4px)",
        md: "var(--radius-md, 8px)",
        lg: "var(--radius-lg, 12px)",
        xl: "var(--radius-xl, 16px)",
        full: "var(--radius-full, 9999px)",
      },
      boxShadow: {
        sm: "var(--shadow-sm, 0 1px 2px 0 rgba(0, 0, 0, 0.05))",
        md: "var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06))",
        lg: "var(--shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05))",
        xl: "var(--shadow-xl, 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04))",
        inner: "var(--shadow-inner, inset 0 2px 4px 0 rgba(0, 0, 0, 0.06))",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".bg-pattern-dot": {
          "background-image": "url('/data:image/svg+xml,%3Csvg viewBox=\"0 0 32 32\" xmlns=\"http://www.w3.org/2000/svg%3E%3Cpath fill=\"%239ca3af\" d=\"M16 0l16 16-16 16L0 32L16 0Z\"%3E%3C/svg%3E')",
          "background-size": "8px 8px",
        },
        ".bg-pattern-soft": {
          "background-image": "url('/data:image/svg+xml,%3Csvg viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg%3E%3Cpath fill=\"%23e5e7eb\" d=\"M120 60L0 0v120H0V60zM0 60l120 0v60H0v-60z\"%3E%3C/path%3E%3C/svg%3E')",
          "background-size": "120px 120px",
        },
      }, { theme: false })
    },
  ],
}