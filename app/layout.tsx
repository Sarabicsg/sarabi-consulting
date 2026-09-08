import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";

/** Typographie officielle de la marque : Montserrat (titres et textes). */
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sarabi Consulting | Stratégie, Performance & Développement",
  description:
    "Sarabi Consulting accompagne dirigeants, entrepreneurs et entreprises dans leurs enjeux de structuration, stratégie, développement et performance. Paris, Abidjan et Brazzaville.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sarabi Consulting",
    locale: "fr_FR",
    title: "Sarabi Consulting | Stratégie, Performance & Développement",
    description:
      "Transformer l'analyse en décisions. Les décisions en résultats. Conseil en stratégie, performance et développement — tous secteurs d'activité.",
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
