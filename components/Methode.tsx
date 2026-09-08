/** Les cinq étapes de la méthode, présentées sous forme de parcours. */
const ETAPES = [
  {
    numero: "01",
    titre: "Analyse & diagnostic",
    texte:
      "Je m'imprègne de votre activité, votre environnement, votre secteur, vos enjeux et vos ambitions : ce qui fonctionne, ce qui bloque, ce qui manque et ce qui peut être optimisé.",
  },
  {
    numero: "02",
    titre: "Recommandations & plans d'action",
    texte:
      "Je construis une ou plusieurs options stratégiques adaptées à votre réalité — une solution, deux solutions ou plusieurs scénarios à confronter.",
  },
  {
    numero: "03",
    titre: "Mise en place",
    texte:
      "Nous transformons la stratégie retenue en actions concrètes et nous la déployons ensemble. Je conseille, mais j'accompagne aussi l'exécution.",
  },
  {
    numero: "04",
    titre: "Mesure des résultats & KPI",
    texte:
      "Nous suivons les résultats avec des indicateurs précis. Mon profil financier et mon expérience en contrôle de gestion intègrent la mesure de la performance à la stratégie.",
  },
  {
    numero: "05",
    titre: "Ajustements & nouvelles décisions",
    texte:
      "Nous analysons ce qui fonctionne, ce qui fonctionne moins bien, et nous réajustons.",
  },
];

/**
 * Rubrique 2 — Méthode.
 * Schéma de parcours en cinq étapes, refermé par une boucle d'itération.
 */
export default function Methode() {
  return (
    <section id="methode" className="bg-ivoire py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="surtitre">Méthode</p>
          <h2 className="titre-section mt-5">
            Une stratégie se construit. Elle se teste. Elle évolue.
          </h2>
          <span className="ligne-doree mt-7" aria-hidden="true" />
        </div>

        {/* Schéma du parcours */}
        <div className="relative mt-16">
          {/* Ligne de progression (ordinateur) */}
          <div
            className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-marine/20 md:block"
            aria-hidden="true"
          />

          <ol className="relative grid gap-9 md:grid-cols-5 md:gap-5">
            {ETAPES.map((etape, index) => (
              <li key={etape.numero} className="relative flex gap-5 md:block">
                {/* Segment vertical (mobile) */}
                {index < ETAPES.length - 1 && (
                  <span
                    className="absolute left-7 top-16 h-[calc(100%+1.25rem)] w-px bg-marine/20 md:hidden"
                    aria-hidden="true"
                  />
                )}

                {/* Jalon numéroté */}
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-dore bg-ivoire text-sm font-bold text-dore">
                  {etape.numero}
                </span>

                <div className="md:mt-6">
                  <h3 className="text-[0.95rem] font-bold leading-snug">
                    {etape.titre}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-marine/70">
                    {etape.texte}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Boucle d'itération : retour de l'étape 05 vers l'étape 01 */}
          <div className="relative mt-12 hidden md:block" aria-hidden="true">
            <svg
              viewBox="0 0 1000 56"
              preserveAspectRatio="none"
              className="h-14 w-full text-dore"
              role="presentation"
            >
              <path
                d="M910 2 v26 a12 12 0 0 1 -12 12 H102 a12 12 0 0 1 -12 -12 V2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M90 2 l-5 9 h10 z"
                fill="currentColor"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <p className="mt-1 text-center text-[0.68rem] font-semibold uppercase tracking-surtitre text-dore">
              Nouveau cycle
            </p>
          </div>
        </div>

        {/* Phrase clé */}
        <div className="mt-16 border-t border-marine/15 pt-12 text-center md:mt-12">
          <p className="mx-auto max-w-3xl text-xl font-bold leading-snug md:text-[1.7rem]">
            La stratégie est vivante&nbsp;: elle évolue avec les résultats.
          </p>
          <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-surtitre text-dore">
            Observer · Décider · Agir · Mesurer · Ajuster
          </p>
        </div>
      </div>
    </section>
  );
}
