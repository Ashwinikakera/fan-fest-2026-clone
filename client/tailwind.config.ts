import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09090b",
        panel: "#151519",
        line: "rgba(255,255,255,0.08)",
        muted: "#a1a1aa",
        bone: "#f4f4f5",
        flame: "#ff3b3f",
        ember: "#ff6a32",
        lime: "#c7ff36"
      },
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        sans: ["DM Sans", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(255,59,63,0.22)",
        button: "0 14px 28px rgba(255,59,63,0.28)"
      }
    }
  },
  plugins: []
} satisfies Config;
