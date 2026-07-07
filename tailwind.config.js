/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        surface: "#141414",
        "surface-raised": "#1C1C1C",
        border: "#2A2A2A",
        primary: {
          DEFAULT: "#DC2626",
          hover: "#991B1B",
          light: "#F87171",
        },
        foreground: "#F3F4F6",
        muted: "#9CA3AF",
      },
      fontFamily: {
        sans: ["Vazirmatn", "Tahoma", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "neon-red": "0 0 18px rgba(220, 38, 38, 0.55), 0 0 42px rgba(220, 38, 38, 0.25)",
        "neon-red-lg": "0 0 28px rgba(220, 38, 38, 0.65), 0 0 64px rgba(220, 38, 38, 0.35)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 14px rgba(220, 38, 38, 0.4), 0 0 30px rgba(220, 38, 38, 0.15)",
          },
          "50%": {
            boxShadow: "0 0 24px rgba(220, 38, 38, 0.7), 0 0 55px rgba(220, 38, 38, 0.35)",
          },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out both",
        "glow-pulse": "glow-pulse 2.4s ease-in-out infinite",
        blink: "blink 1s step-start infinite",
      },
    },
  },
  plugins: [],
};
