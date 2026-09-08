import Link from "next/link";
import LogoSarabi from "./LogoSarabi";
import Footer from "./Footer";

/**
 * Gabarit commun aux pages légales (mentions légales, politique de confidentialité).
 */
export default function PageLegale({
  titre,
  children,
}: {
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-marine/10 bg-white">
        <div className="mx-auto flex h-20 max-w-contenu items-center justify-between px-6">
          <Link href="/" aria-label="Retour à l'accueil">
            <LogoSarabi variante="bleu" className="h-10 w-auto" />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-marine transition-colors hover:text-dore"
          >
            ← Retour à l&rsquo;accueil
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-20">
        <span className="ligne-doree mb-8" aria-hidden="true" />
        <h1 className="text-3xl font-bold md:text-4xl">{titre}</h1>
        <div className="mt-10 space-y-6 text-sm leading-relaxed text-marine/80">
          {children}
        </div>
      </main>

      <Footer />
    </>
  );
}
