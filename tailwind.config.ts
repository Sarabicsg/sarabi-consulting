import type { Config } from "tailwindcss";

/**
 * Configuration Tailwind CSS — identité visuelle Sarabi Consulting.
 * Couleurs de marque : bleu marine, doré, blanc, fond clair secondaire.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        marine: "#132469",
        dore: "#AE8101",
        ivoire: "#F7F4EC",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        contenu: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
