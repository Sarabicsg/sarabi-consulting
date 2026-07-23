/** Les quatre étapes de la méthode Sarabi Consulting. */
const ETAPES = [
  {
    numero: "01",
    titre: "Diagnostic",
    texte: "Comprendre la vision, l'organisation, les enjeux et les priorités.",
  },
  {
    numero: "02",
    titre: "Stratégie",
    texte: "Définir le positionnement, les objectifs, les indicateurs et le modèle économique.",
  },
  {
    numero: "03",
    titre: "Structuration",
    texte: "Mettre en place les outils, les processus, les équipes et les responsabilités.",
  },
  {
    numero: "04",
    titre: "Pilotage",
    texte: "Mesurer les résultats, réajuster la stratégie et accompagner la montée en performance.",
  },
];

/**
 * Section « Notre approche » : méthode en quatre étapes, sur fond bleu.
 */
export default function Approche() {
  return (
    <section id="approche" className="bg-marine py-24 text-white md:py-32">
      <div className="mx-auto max-w-contenu px-6">
        <span className="ligne-doree mb-8" aria-hidden="true" />
        <h2 className="text-3xl font-bold leading-tight md:text-4xl">Notre approche</h2>

        <div className="mt-16 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPES.map((etape) => (
            <article key={etape.numero} className="bg-marine p-8">
              <p className="text-3xl font-bold text-dore">{etape.numero}</p>
              <h3 className="mt-4 text-lg font-bold">{etape.titre}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{etape.texte}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
