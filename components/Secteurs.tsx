import Image from "next/image";

/** Les trois univers d'intervention, illustrés par les visuels de la marque. */
const SECTEURS = [
  {
    titre: "Musique",
    description:
      "Artistes, producteurs, labels et structures de production accompagnés dans la structuration et la valorisation de leurs projets.",
    image: "/secteur-musique.jpg",
    alt: "Studio d'enregistrement : console de mixage et microphone",
  },
  {
    titre: "Sport & football",
    description:
      "Sportifs, agents et clubs conseillés sur leur trajectoire économique, leur organisation et la gestion de leur performance.",
    image: "/secteur-sport.jpg",
    alt: "Stade de football illuminé, ballon au premier plan",
  },
  {
    titre: "Entertainment & industries créatives",
    description:
      "Studios, agences et entreprises créatives structurés pour conjuguer exigence artistique et rentabilité durable.",
    image: "/secteur-industries-creatives.jpg",
    alt: "Plateau de tournage : fauteuil de réalisateur, caméra et clap",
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
            <article
              key={secteur.titre}
              className="overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={secteur.image}
                  alt={secteur.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t-2 border-dore p-8">
                <h3 className="text-lg font-bold">{secteur.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-marine/70">
                  {secteur.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
