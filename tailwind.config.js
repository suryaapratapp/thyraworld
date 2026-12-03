/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* Canvas — warmed very slightly off pure white so photography and
           cream yarn don't look grey against it. */
        canvas: {
          DEFAULT: "#FFFCFD",
          soft: "#FDF8FB",
          warm: "#FFFAF6",
          sink: "#F7F2F7",
        },
        /* Neutrals carry a trace of violet so they sit with the accents
           instead of reading as flat grey. */
        ink: {
          900: "#1A1726",
          800: "#2A2538",
          700: "#3C3650",
          500: "#5E5774",
          400: "#857D9C",
          300: "#ADA5C0",
          200: "#DAD3E4",
          100: "#EDE8F3",
          50: "#F6F3F9",
        },
        candy: {
          pink: "#FF4D8D",
          rose: "#FF7FA8",
          violet: "#7C3AED",
          plum: "#9D5BF5",
          mint: "#06D6A0",
          yellow: "#FFC631",
          coral: "#FF7A5C",
          sky: "#4CC9F0",
        },
      },
      boxShadow: {
        /* Two-layer shadows: a tight contact shadow plus a wide diffuse one.
           Reads far softer than a single large blur. */
        soft: "0 1px 2px rgba(26,23,38,0.04), 0 4px 16px rgba(26,23,38,0.05)",
        card: "0 1px 2px rgba(26,23,38,0.05), 0 10px 28px rgba(26,23,38,0.07)",
        lift: "0 2px 6px rgba(26,23,38,0.06), 0 22px 48px rgba(26,23,38,0.12)",
        pink: "0 2px 6px rgba(255,77,141,0.18), 0 12px 28px rgba(255,77,141,0.26)",
        violet: "0 2px 6px rgba(124,58,237,0.16), 0 12px 28px rgba(124,58,237,0.24)",
        mint: "0 2px 6px rgba(6,214,160,0.16), 0 12px 28px rgba(6,214,160,0.22)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.7)",
      },
      fontFamily: {
        display: ["Fredoka", "ui-rounded", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        /* Display sizes with line-height and tracking baked in, so headings
           stay consistent wherever they're used. */
        "display-sm": ["1.75rem", { lineHeight: "1.18", letterSpacing: "-0.015em" }],
        "display-md": ["2.25rem", { lineHeight: "1.14", letterSpacing: "-0.018em" }],
        "display-lg": ["3rem", { lineHeight: "1.08", letterSpacing: "-0.022em" }],
        "display-xl": ["3.75rem", { lineHeight: "1.04", letterSpacing: "-0.025em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "mesh-hero":
          "radial-gradient(46rem 32rem at 6% -8%, rgba(255,77,141,0.13), transparent 62%), radial-gradient(40rem 28rem at 94% 2%, rgba(124,58,237,0.12), transparent 60%), radial-gradient(36rem 26rem at 52% 106%, rgba(6,214,160,0.10), transparent 62%)",
        "mesh-soft":
          "radial-gradient(30rem 20rem at 92% 0%, rgba(255,198,49,0.11), transparent 62%), radial-gradient(28rem 20rem at 2% 100%, rgba(76,201,240,0.10), transparent 62%)",
        "candy-gradient":
          "linear-gradient(118deg, #FF4D8D 0%, #B14AD2 52%, #7C3AED 100%)",
        "candy-soft":
          "linear-gradient(118deg, rgba(255,77,141,0.12) 0%, rgba(124,58,237,0.12) 100%)",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(0,-22px,0) scale(1.06)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        blob: "blob 16s ease-in-out infinite",
        "blob-slow": "blob 22s ease-in-out infinite",
        "fade-up": "fade-up 0.55s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 7s ease-in-out infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
