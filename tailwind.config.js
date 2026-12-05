/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [`./src/pages/**/*.{js,jsx}`, `./src/components/**/*.{js,jsx}`],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        "bg-deep": "var(--color-bg-deep)",
        ink: "var(--color-ink)",
        "ink-muted": "var(--color-ink-muted)",
        accent: "var(--color-accent)",
        "accent-soft": "var(--color-accent-soft)",
        line: "var(--color-line)",
        surface: "var(--color-surface)",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["Figtree", "sans-serif"],
      },
      maxWidth: {
        prose: "38rem",
      },
      spacing: {
        section: "var(--space-section)",
      },
    },
  },
  plugins: [],
};
