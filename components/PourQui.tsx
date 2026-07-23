/** Les deux catégories de clientèle. */
const CATEGORIES = [
  {
    titre: "Pour les talents",
    profils: [
      "Artistes",
      "Producteurs",
      "Managers",
      "Sportifs",
      "Agents",
      "Directeurs artistiques",
    ],
  },
  {
    titre: "Pour les structures",
    profils: [
      "Labels",
      "Agences",
      "Clubs sportifs",
      "Studios",
      "Entreprises créatives",
      "Structures de production",
    ],
  },
];

/**
 * Section « Pour qui ? » : talents et structures.
 */
export default function PourQui() {
  return (
    <section id="pour-qui" className="bg-ivoire py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6">
        <span className="ligne-doree mb-8" aria-hidden="true" />
        <h2 className="text-3xl font-bold leading-tight md:text-4xl">Pour qui&nbsp;?</h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {CATEGORIES.map((categorie) => (
            <article key={categorie.titre} className="border-t-2 border-dore bg-white p-10">
              <h3 className="text-xl font-bold">{categorie.titre}</h3>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
                {categorie.profils.map((profil) => (
                  <li key={profil} className="flex items-center gap-3 text-sm text-marine/80">
                    <span className="h-px w-5 shrink-0 bg-dore" aria-hidden="true" />
                    {profil}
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
