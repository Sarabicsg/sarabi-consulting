/** Données des trois offres du cabinet. */
const OFFRES = [
  {
    numero: "01",
    titre: "Stratégie business",
    points: [
      "Diagnostic stratégique",
      "Étude du marché",
      "Analyse concurrentielle",
      "Positionnement",
      "Modèle économique",
      "Stratégie de développement",
      "Feuille de route",
    ],
  },
  {
    numero: "02",
    titre: "Stratégie financière",
    points: [
      "Analyse de performance",
      "Budgets et prévisions",
      "Rentabilité",
      "Trésorerie",
      "Tableaux de bord",
      "Indicateurs de performance",
      "Aide à la décision",
      "Restructuration financière",
    ],
  },
  {
    numero: "03",
    titre: "Accompagnement 360°",
    points: [
      "Structuration de l'activité",
      "Organisation des équipes",
      "Définition des rôles",
      "Gestion de projet",
      "Pilotage des objectifs",
      "Développement des compétences",
      "Suivi de la performance",
    ],
  },
];

/**
 * Section « Ce que nous faisons » : présentation des trois offres.
 */
export default function Expertise() {
  return (
    <section id="expertise" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6">
        <span className="ligne-doree mb-8" aria-hidden="true" />
        <h2 className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
          Un cabinet de conseil dédié aux ambitions à fort potentiel.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-marine/70 md:text-lg">
          Nous transformons une vision créative ou sportive en une organisation
          structurée, rentable et durable.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {OFFRES.map((offre) => (
            <article
              key={offre.numero}
              className="border-t-2 border-dore bg-ivoire p-8 transition-shadow hover:shadow-lg"
            >
              <p className="text-sm font-semibold tracking-widest text-dore">
                {offre.numero}
              </p>
              <h3 className="mt-3 text-xl font-bold">{offre.titre}</h3>
              <ul className="mt-6 space-y-2.5">
                {offre.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-marine/80">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-dore" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
