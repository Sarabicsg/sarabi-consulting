import Link from "next/link";
import LogoSarabi from "./LogoSarabi";
import {
  CALENDLY_URL,
  CTA_PRINCIPAL,
  IMPLANTATIONS,
  LINKEDIN_URL,
  SITE_NAME,
} from "@/lib/config";

/**
 * Pied de page léger : logo, rendez-vous, liens utiles, copyright dynamique.
 */
export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="border-t border-marine/10 bg-white py-12">
      <div className="mx-auto max-w-contenu px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <LogoSarabi variante="bleu" className="h-9 w-auto" />
            <p className="mt-3 text-xs tracking-wide text-marine/50">
              {IMPLANTATIONS}
            </p>
          </div>

          <nav
            aria-label="Liens du pied de page"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-marine/60"
          >
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-dore hover:opacity-80"
            >
              {CTA_PRINCIPAL}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-dore"
            >
              LinkedIn
            </a>
            <Link href="/mentions-legales" className="hover:text-dore">
              Mentions légales
            </Link>
            <Link href="/politique-de-confidentialite" className="hover:text-dore">
              Confidentialité
            </Link>
          </nav>
        </div>

        <p className="mt-10 border-t border-marine/10 pt-6 text-[0.68rem] text-marine/40">
          © {annee} {SITE_NAME}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
