import Image from "next/image";
import { CALENDLY_URL } from "@/lib/config";

/** Les quatre domaines d'intervention. */
const DOMAINES = [
  {
    numero: "01",
    titre: "Structuration",
    texte:
      "Clarifier l'organisation, les priorités, les rôles et les méthodes de travail pour créer des bases solides.",
  },
  {
    numero: "02",
    titre: "Stratégie & développement",
    texte:
      "Identifier les opportunités de croissance, challenger le modèle existant et définir les bons leviers de développement.",
  },
  {
    numero: "03",
    titre: "Performance",
    texte:
      "Transformer les objectifs en indicateurs, mesurer les résultats et identifier les leviers qui créent réellement de la valeur.",
  },
  {
    numero: "04",
    titre: "Conseil & aide à la décision",
    texte:
      "Apporter un regard extérieur, confronter plusieurs scénarios et aider à prendre des décisions éclairées.",
  },
];

/**
 * Rubrique 1 — Expertise (« Ce que je fais »).
 * Composition éditoriale : photo à gauche, contenu à droite sur ordinateur.
 */
export default function Expertise() {
  return (
    <section id="expertise" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-contenu px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Photo éditoriale, encadrée d'un filet doré */}
          <figure className="relative lg:sticky lg:top-28">
            <div
              className="absolute -bottom-4 -left-4 h-full w-full border border-dore"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/nalyssa-portrait.jpg"
                alt="Nalyssa Kololo, consultante en stratégie, performance et développement"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>

          {/* Contenu */}
          <div>
            <p className="surtitre">Expertise</p>
            <h2 className="titre-section mt-5">De la création à l&rsquo;accélération.</h2>
            <span className="ligne-doree mt-7" aria-hidden="true" />

            <p className="mt-7 max-w-xl text-base leading-relaxed text-marine/75">
              Il n&rsquo;existe pas une seule bonne stratégie. Il existe la
              stratégie qui correspond à votre entreprise, votre marché, vos
              ressources et vos ambitions à un instant donné.
            </p>

            <div className="mt-12 grid gap-px bg-marine/10 sm:grid-cols-2">
              {DOMAINES.map((domaine) => (
                <article key={domaine.numero} className="bg-white p-7">
                  <p className="numero">{domaine.numero}</p>
                  <h3 className="mt-3 text-[0.95rem] font-bold">{domaine.titre}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-marine/70">
                    {domaine.texte}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-12 border-l-2 border-dore pl-6 text-base leading-relaxed text-marine/85">
              J&rsquo;interviens aussi bien au stade de création qu&rsquo;au stade de
              croissance, de restructuration ou de transformation&nbsp;: au
              lancement d&rsquo;une activité, pour la structurer, pour la faire
              croître, pour lever un blocage, pour revoir une organisation ou pour
              tester une nouvelle stratégie.
            </p>

            <div className="mt-10">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bouton-contour border-marine/25 text-marine hover:border-dore hover:text-dore"
              >
                Échanger sur votre projet
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
