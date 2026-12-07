/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
      keyframes: {
        fall: {
          "0%": { transform: "translateY(-12vh)" },
          "100%": { transform: "translateY(112vh)" },
        },
        snow: {
          "0%": { transform: "translate(0,-10vh)" },
          "50%": { transform: "translate(24px,50vh)" },
          "100%": { transform: "translate(-16px,110vh)" },
        },
        drift: {
          "0%": { transform: "translateX(-30%)" },
          "100%": { transform: "translateX(130vw)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.15" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%,100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" },
        },
        flash: {
          "0%,88%,100%": { opacity: "0" },
          "90%": { opacity: "0.5" },
          "92%": { opacity: "0.05" },
          "94%": { opacity: "0.35" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        grow: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        fall: "fall linear infinite",
        snow: "snow linear infinite",
        drift: "drift linear infinite",
        twinkle: "twinkle ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        glow: "glow 6s ease-in-out infinite",
        flash: "flash 7s linear infinite",
        rise: "rise 0.7s cubic-bezier(0.22,1,0.36,1) both",
        grow: "grow 0.9s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
