import SymboleSarabi from "./SymboleSarabi";
import { CALENDLY_URL, SIGNATURE } from "@/lib/config";

/**
 * Section d'ouverture sur fond bleu profond :
 * titre, sous-titre, deux boutons d'action et signature de marque.
 */
export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-marine pb-28 pt-40 text-white">
      {/* Symbole Sarabi, présent de manière discrète en arrière-plan */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-10 md:-right-10">
        <SymboleSarabi taille={520} className="text-white" />
      </div>

      <div className="relative mx-auto max-w-contenu px-6">
        <div className="apparition max-w-3xl">
          <span className="ligne-doree mb-8" aria-hidden="true" />
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            La stratégie au service des acteurs de l&rsquo;entertainment.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Sarabi Consulting accompagne les talents, dirigeants et organisations
            de la musique, du sport et du divertissement dans leur structuration
            stratégique, financière et opérationnelle.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-dore px-8 py-4 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Échanger sur votre projet
            </a>
            <a
              href="#approche"
              className="rounded-sm border border-white/40 px-8 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-dore hover:text-dore"
            >
              Découvrir notre approche
            </a>
          </div>

          <p className="mt-14 text-sm font-semibold tracking-[0.25em] text-dore">
            {SIGNATURE.toUpperCase()}
          </p>
        </div>
      </div>
    </section>
  );
}
