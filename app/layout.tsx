import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";

/** Typographie officielle de la marque (titres et textes). */
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sarabi Consulting | Stratégie business et financière pour l'entertainment",
  description:
    "Sarabi Consulting accompagne les professionnels de la musique, du sport et de l'entertainment dans leur stratégie business, leur performance financière et leur structuration.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sarabi Consulting",
    locale: "fr_FR",
    title: "Sarabi Consulting | Stratégie business et financière pour l'entertainment",
    description:
      "Stratégie business, stratégie financière et accompagnement à 360° pour les acteurs de la musique, du sport et de l'entertainment.",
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
