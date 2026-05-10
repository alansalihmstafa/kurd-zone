import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#0b0f0d",
        panel:     "#111613",
        panel2:    "#161d1a",
        border:    "#1f2a25",
        muted:     "#9aa4a0",
        ink:       "#e8efeb",
        brand: {
          50:  "#e8f7ee",
          100: "#c7ecd4",
          200: "#9bdcb1",
          300: "#65c889",
          400: "#3bb56b",
          500: "#1f9d54",
          600: "#168143",
          700: "#106635",
          800: "#0c4d28",
          900: "#08361c",
        },
        gold: "#d4b35a",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Tahoma", "Arial"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        "brand-grad": "linear-gradient(135deg,#1f9d54 0%,#0c4d28 100%)",
        "hero-grad": "radial-gradient(1200px 600px at 80% -10%, rgba(31,157,84,.35), transparent 60%), radial-gradient(900px 500px at -10% 110%, rgba(212,179,90,.18), transparent 60%)",
        "shine": "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,0) 40%)",
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(31,157,84,.45)",
        card: "0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px -15px rgba(0,0,0,.6)",
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        floaty:  { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: {
        shimmer: "shimmer 2.4s linear infinite",
        floaty:  "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
