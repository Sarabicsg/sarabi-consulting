/**
 * Visuels abstraits et éditoriaux (SVG) pour chaque univers,
 * afin d'éviter toute photographie cliché.
 */
const SECTEURS = [
  {
    titre: "Musique",
    description:
      "Artistes, producteurs, labels et structures de production accompagnés dans la structuration et la valorisation de leurs projets.",
    visuel: (
      <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden="true">
        {/* Ondes minimalistes */}
        {[20, 35, 50, 65, 80, 95].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={40 - [10, 22, 16, 26, 12, 18][i] / 2}
            width="4"
            height={[10, 22, 16, 26, 12, 18][i]}
            rx="2"
            fill={i % 2 === 0 ? "#132469" : "#AE8101"}
          />
        ))}
      </svg>
    ),
  },
  {
    titre: "Sport & football",
    description:
      "Sportifs, agents et clubs conseillés sur leur trajectoire économique, leur organisation et la gestion de leur performance.",
    visuel: (
      <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden="true">
        {/* Trajectoire ascendante */}
        <path
          d="M15 65 L45 45 L70 52 L105 20"
          fill="none"
          stroke="#132469"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="105" cy="20" r="6" fill="#AE8101" />
      </svg>
    ),
  },
  {
    titre: "Entertainment & industries créatives",
    description:
      "Studios, agences et entreprises créatives structurés pour conjuguer exigence artistique et rentabilité durable.",
    visuel: (
      <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden="true">
        {/* Composition géométrique */}
        <circle cx="45" cy="40" r="22" fill="#132469" />
        <circle cx="72" cy="40" r="22" fill="none" stroke="#AE8101" strokeWidth="2.5" />
      </svg>
    ),
  },
];

/**
 * Section « Nos secteurs » : les trois univers d'intervention.
 */
export default function Secteurs() {
  return (
    <section id="secteurs" className="bg-ivoire py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6">
        <span className="ligne-doree mb-8" aria-hidden="true" />
        <h2 className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
          Comprendre la créativité. Maîtriser les chiffres.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-marine/70 md:text-lg">
          Le secteur de l&rsquo;entertainment exige de conjuguer vision créative,
          performance économique et excellence opérationnelle. Sarabi Consulting
          intervient à l&rsquo;intersection de ces trois enjeux.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {SECTEURS.map((secteur) => (
            <article key={secteur.titre} className="bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex h-28 items-center justify-center border-b border-marine/10 pb-6">
                {secteur.visuel}
              </div>
              <h3 className="mt-6 text-lg font-bold">{secteur.titre}</h3>
              <p className="mt-3 text-sm leading-relaxed text-marine/70">
                {secteur.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
