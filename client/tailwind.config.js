/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101418",
        paper: "#F6F7F5",
        surface: "#FFFFFF",
        line: "#E4E7E2",
        muted: "#6B7280",
        signal: {
          DEFAULT: "#0E7C6B",
          50: "#EAF6F3",
          100: "#CFEBE3",
          400: "#1C9C86",
          500: "#0E7C6B",
          600: "#0A6255",
          700: "#084B42",
        },
        amber: {
          DEFAULT: "#B45309",
          50: "#FDF3E7",
        },
        rose: {
          DEFAULT: "#B3261E",
          50: "#FBEAE9",
        },
      },
      fontFamily: {
        display: ["\"Space Grotesk\"", "system-ui", "sans-serif"],
        body: ["\"Inter\"", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,20,24,0.04), 0 8px 24px -12px rgba(16,20,24,0.12)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(2200%)" },
        },
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        scan: "scan 3.2s ease-in-out infinite alternate",
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
