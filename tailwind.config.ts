import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        card: "var(--card)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        success: "var(--success)",
        danger: "var(--danger)",
        accent: "var(--accent)"
      },
      boxShadow: {
        soft: "0 14px 40px -20px rgba(15, 23, 42, 0.18)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(37, 99, 235, 0.16), transparent 42%), radial-gradient(circle at right, rgba(15, 23, 42, 0.08), transparent 28%)"
      }
    }
  },
  plugins: [],
};

export default config;
