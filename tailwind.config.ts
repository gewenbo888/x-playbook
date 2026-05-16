import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#0a0d12",
        "bg-2":    "#0d1119",
        surface:   "#121724",
        "surface-2": "#181f31",
        line:      "#202739",
        "line-2":  "#2e3651",
        text:      "#e6e8ec",
        "text-2":  "#cfd2dc",
        muted:     "#8a8fa3",
        dim:       "#52576b",
        green:     "#5fde9e",
        "green-2": "#8be9b8",
        amber:     "#ffb547",
        "amber-2": "#ffcc7a",
        coral:     "#ff7a6b",
        "coral-2": "#ffa89c",
        cyan:      "#7eb5ed",
        "cyan-2":  "#a5c9f0",
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        body:    ['"Manrope"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono:    ['"JetBrains Mono"', '"SF Mono"', "Menlo", "monospace"],
        zhDisplay: ['"Noto Sans SC"', "system-ui", "sans-serif"],
        zh:        ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.025em",
      },
      animation: {
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "data-blink": "dataBlink 1.6s steps(2,end) infinite",
        "scan":       "scan 7s ease-in-out infinite",
      },
      keyframes: {
        pulseSoft: { "0%, 100%": { opacity: ".55" }, "50%": { opacity: "1" } },
        dataBlink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: ".25" } },
        scan: {
          "0%, 100%": { transform: "translateY(0%)", opacity: "0" },
          "50%":      { transform: "translateY(100%)", opacity: ".3" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
