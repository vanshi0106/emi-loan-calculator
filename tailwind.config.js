/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#11162A",
        ledger: "#C9A227",
        paper: "#F4EFE3",
        slate: "#8089A3",
        mint: "#3FAE82",
        coral: "#E1654A",
        panel: "#171D35",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backgroundImage: {
        "dot-texture":
          "radial-gradient(circle, rgba(244,239,227,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        dots: "14px 14px",
      },
    },
  },
  plugins: [],
};
