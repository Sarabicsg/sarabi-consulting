import PortraitFondatrice from "./PortraitFondatrice";

/** Organisations dans lesquelles l'expérience a été acquise (noms en typographie). */
const ORGANISATIONS = ["Total", "Bosch", "La Poste", "Chambre de commerce"];

/** Références académiques et professionnelles. */
const REFERENCES = [
  "Master 2 en ingénierie financière",
  "Certification HEC en stratégie",
  "Huit années d'expérience professionnelle",
];

/**
 * Section « Qui sommes-nous ? » : texte à gauche, photo à droite sur ordinateur ;
 * photo après le texte sur mobile.
 */
export default function APropos() {
  return (
    <section id="a-propos" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-contenu items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Texte */}
        <div>
          <span className="ligne-doree mb-8" aria-hidden="true" />
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Une expertise issue des grands groupes, pensée pour l&rsquo;entertainment.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-marine/80">
            <p>
              Nalyssa Kololo est la fondatrice de Sarabi Consulting. Consultante
              en stratégie business et financière, elle accompagne les dirigeants,
              les talents et les porteurs de projets dans leur structuration et
              leurs décisions stratégiques.
            </p>
            <p>
              Elle dispose de huit années d&rsquo;expérience en analyse de
              performance, contrôle financier, pilotage et aide à la décision,
              acquises notamment au sein de grandes organisations.
            </p>
            <p>
              Son approche associe rigueur financière, vision stratégique,
              pragmatisme et compréhension des enjeux humains et opérationnels.
            </p>
          </div>

          {/* Références */}
          <ul className="mt-10 space-y-3">
            {REFERENCES.map((ref) => (
              <li key={ref} className="flex items-center gap-3 text-sm font-medium">
                <span className="h-px w-6 bg-dore" aria-hidden="true" />
                {ref}
              </li>
            ))}
          </ul>

          {/* Organisations — noms affichés en typographie uniquement */}
          <p className="mt-12 text-xs font-semibold tracking-[0.2em] text-marine/50">
            EXPÉRIENCE ACQUISE NOTAMMENT AU SEIN DE
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3">
            {ORGANISATIONS.map((nom) => (
              <li key={nom} className="text-lg font-semibold tracking-wide text-marine/60">
                {nom}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo de la fondatrice */}
        <div className="relative">
          <div className="absolute -bottom-4 -right-4 h-full w-full border border-dore" aria-hidden="true" />
          <div className="relative">
            <PortraitFondatrice />
          </div>
        </div>
      </div>
    </section>
  );
}
