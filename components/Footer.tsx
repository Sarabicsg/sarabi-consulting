import Link from "next/link";
import LogoSarabi from "./LogoSarabi";
import { CONTACT_EMAIL, IMPLANTATIONS, SIGNATURE, SITE_NAME } from "@/lib/config";

/**
 * Pied de page : logo, signature, implantations, contact,
 * liens légaux et copyright dynamique.
 */
export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-marine pb-10 pt-16 text-white">
      <div className="mx-auto max-w-contenu px-6">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <LogoSarabi variante="blanc" />
            <p className="mt-4 text-sm font-semibold tracking-[0.2em] text-dore">
              {SIGNATURE.toUpperCase()}
            </p>
          </div>

          <div className="text-sm text-white/70">
            <p>{IMPLANTATIONS}</p>
            <p className="mt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline-offset-4 hover:text-dore hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center">
          <p>
            © {annee} {SITE_NAME}. Tous droits réservés.
          </p>
          <nav aria-label="Liens légaux" className="flex gap-8">
            <Link href="/mentions-legales" className="hover:text-dore">
              Mentions légales
            </Link>
            <Link href="/politique-de-confidentialite" className="hover:text-dore">
              Politique de confidentialité
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
