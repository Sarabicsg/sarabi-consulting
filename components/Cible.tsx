import { CALENDLY_URL, CTA_DECOUVERTE, IMPLANTATIONS } from "@/lib/config";

/** Les quatre profils accompagnés. */
const PROFILS = [
  {
    titre: "Entrepreneurs en création",
    texte:
      "Structurer une idée, poser les bonnes bases et construire un modèle cohérent.",
  },
  {
    titre: "Entreprises en développement",
    texte:
      "Franchir un cap, structurer la croissance et renforcer la performance.",
  },
  {
    titre: "Entreprises en transformation",
    texte:
      "Revoir l'organisation, le positionnement ou les méthodes de travail.",
  },
  {
    titre: "Dirigeants",
    texte:
      "Bénéficier d'un regard extérieur pour challenger une décision, une stratégie ou une ambition.",
  },
];

/**
 * Rubrique 4 — Cible (« À qui je m'adresse »), suivie de l'appel à l'action final.
 */
export default function Cible() {
  return (
    <section id="cible" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="surtitre">Cible</p>
          <h2 className="titre-section mt-5">
            Les secteurs changent. La méthode reste.
          </h2>
          <span className="ligne-doree mt-7" aria-hidden="true" />
          <p className="mt-7 text-base leading-relaxed text-marine/75">
            Je ne limite pas mon expertise à un secteur d&rsquo;activité. Chaque
            marché possède ses codes, ses contraintes et ses opportunités. Mon
            métier consiste précisément à les comprendre.
          </p>
        </div>

        {/* Les quatre profils */}
        <div className="mt-14 grid gap-px bg-marine/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILS.map((profil) => (
            <article key={profil.titre} className="bg-white p-8">
              <span className="ligne-doree" aria-hidden="true" />
              <h3 className="mt-6 text-[0.95rem] font-bold leading-snug">
                {profil.titre}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-marine/70">
                {profil.texte}
              </p>
            </article>
          ))}
        </div>

        {/* Portée : tous secteurs et implantations */}
        <div className="mt-14 flex flex-col items-center gap-3 border-y border-marine/10 py-9 text-center">
          <p className="text-xl font-bold tracking-tight md:text-2xl">
            Tous secteurs d&rsquo;activité
          </p>
          <p className="text-[0.68rem] font-semibold uppercase tracking-surtitre text-dore">
            {IMPLANTATIONS}
          </p>
        </div>

        {/* Clôture + appel à l'action final */}
        <div className="mt-16 bg-ivoire px-8 py-16 text-center md:px-16 md:py-20">
          <p className="mx-auto max-w-3xl text-[1.4rem] font-bold leading-snug md:text-[2rem]">
            La bonne stratégie n&rsquo;est pas celle qui paraît parfaite sur le
            papier. C&rsquo;est celle qui produit des résultats dans votre réalité.
          </p>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-marine/70">
            Des contextes différents. Une même méthode&nbsp;: comprendre, décider,
            agir et mesurer.
          </p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bouton-dore mt-10"
          >
            {CTA_DECOUVERTE}
          </a>
        </div>
      </div>
    </section>
  );
}
