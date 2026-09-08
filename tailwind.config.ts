import type { Config } from "tailwindcss";

/**
 * Configuration Tailwind CSS — identité visuelle Sarabi Consulting.
 * Bleu marine #132469, doré #AE8101, ivoire, gris clair #F5F5F5.
 * Typographie unique de la marque : Montserrat.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        marine: "#132469",
        dore: "#AE8101",
        ivoire: "#F7F4EC",
        perle: "#F5F5F5",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        contenu: "76rem",
      },
      letterSpacing: {
        surtitre: "0.28em",
      },
    },
  },
  plugins: [],
};

export default config;
