/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1A2F",
          900: "#0A1A2F",
          800: "#0E2238",
          700: "#132B45",
        },
        steel: {
          DEFAULT: "#3A4A5A",
          light: "#6B7A8A",
          dark: "#2A3845",
        },
        offwhite: "#F4F6F8",
        amber: {
          DEFAULT: "#E8A33D",
          dark: "#C8851F",
        },
        // shadcn-compatible tokens mapped to the brand palette
        border: "rgba(107, 122, 138, 0.18)",
        input: "rgba(107, 122, 138, 0.24)",
        ring: "#E8A33D",
        background: "#0A1A2F",
        foreground: "#F4F6F8",
        primary: {
          DEFAULT: "#F4F6F8",
          foreground: "#0A1A2F",
        },
        secondary: {
          DEFAULT: "#3A4A5A",
          foreground: "#F4F6F8",
        },
        muted: {
          DEFAULT: "#132B45",
          foreground: "#6B7A8A",
        },
        accent: {
          DEFAULT: "#E8A33D",
          foreground: "#0A1A2F",
        },
        card: {
          DEFAULT: "#0E2238",
          foreground: "#F4F6F8",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "2px",
        md: "2px",
        sm: "1px",
      },
      letterSpacing: {
        label: "0.18em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
