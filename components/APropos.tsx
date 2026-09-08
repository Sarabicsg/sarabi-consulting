import Image from "next/image";
import LogoEntreprise from "./LogoEntreprise";
import { LINKEDIN_URL } from "@/lib/config";

/** Organisations du parcours professionnel. */
const PARCOURS = [
  { nom: "Bosch", fichier: "bosch.png", hauteur: "h-6 md:h-7" },
  {
    nom: "La Poste — École de la Banque et du Réseau",
    fichier: "la-poste.png",
    hauteur: "h-7 md:h-9",
  },
  { nom: "Veolia", fichier: "veolia.png", hauteur: "h-5 md:h-6" },
  {
    nom: "Chambre de Commerce et d'Industrie",
    fichier: "cci.png",
    hauteur: "h-7 md:h-9",
  },
  { nom: "TotalEnergies", fichier: "totalenergies.png", hauteur: "h-9 md:h-11" },
];

/** Repères de parcours mis en avant. */
const REPERES = [
  { valeur: "INSEEC", detail: "Ingénierie financière" },
  { valeur: "HEC", detail: "Stratégie" },
  { valeur: "7 ans", detail: "D'expérience professionnelle" },
];

/**
 * Rubrique 3 — À propos.
 * Fond bleu marine : le bloc le plus incarné de la page.
 */
export default function APropos() {
  return (
    <section id="a-propos" className="bg-marine py-24 text-white md:py-32">
      <div className="mx-auto max-w-contenu px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Portrait */}
          <figure className="relative lg:sticky lg:top-28">
            <div
              className="absolute -bottom-4 -left-4 h-full w-full border border-dore"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/nalyssa-apropos.jpg"
                alt="Nalyssa Kololo, fondatrice de Sarabi Consulting"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>

          {/* Contenu */}
          <div>
            <p className="surtitre">À propos</p>
            <h2 className="titre-section mt-5">Nalyssa</h2>
            <p className="mt-4 text-sm font-medium tracking-wide text-dore">
              Consultante en stratégie, performance et développement
            </p>
            <span className="ligne-doree mt-7" aria-hidden="true" />

            <div className="mt-8 space-y-5 text-base leading-relaxed text-white/80">
              <p>
                J&rsquo;ai construit mon parcours autour d&rsquo;une compétence
                centrale&nbsp;: l&rsquo;analyse.
              </p>
              <p>
                Depuis 7 ans, j&rsquo;évolue dans des environnements où il faut
                comprendre les chiffres, analyser la performance, identifier les
                problèmes, challenger les évidences et transformer
                l&rsquo;information en décisions concrètes.
              </p>
              <p>
                Mon expérience en contrôle de gestion, en analyse de performance et
                en consulting m&rsquo;a donné une lecture financière des
                entreprises, mais ma manière de travailler va bien au-delà des
                chiffres. J&rsquo;observe également les organisations, les
                comportements, les marchés, les codes relationnels, les
                positionnements et les opportunités.
              </p>
              <p className="text-white">
                Cette capacité d&rsquo;analyse me permet de passer rapidement
                d&rsquo;un univers à un autre et de m&rsquo;adapter à différents
                environnements professionnels.
              </p>
            </div>

            {/* Diplômes et expérience */}
            <dl className="mt-11 grid grid-cols-3 gap-px overflow-hidden bg-white/15">
              {REPERES.map((repere) => (
                <div key={repere.valeur} className="bg-marine px-3 py-6 text-center">
                  <dt className="text-lg font-bold tracking-tight md:text-xl">
                    {repere.valeur}
                  </dt>
                  <dd className="mt-2 text-[0.62rem] uppercase leading-relaxed tracking-[0.14em] text-white/55">
                    {repere.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm leading-relaxed text-white/60">
              Diplômée de l&rsquo;INSEEC en ingénierie financière et de HEC en
              stratégie.
            </p>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 border-b border-dore/50 pb-1 text-sm font-medium text-dore transition-colors hover:border-dore"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.76-1.95C20.5 8.75 21 11 21 14v7h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.38 1.6-2.38 3.27V21H9z" />
              </svg>
              Profil LinkedIn
            </a>

            {/* Parcours : organisations */}
            <div className="mt-14 border-t border-white/15 pt-9">
              <p className="text-[0.65rem] font-semibold uppercase tracking-surtitre text-white/45">
                Quelques environnements dans lesquels j&rsquo;ai évolué
              </p>
              <ul className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-7">
                {PARCOURS.map((organisation) => (
                  <li key={organisation.nom} className="flex items-center">
                    <LogoEntreprise
                      nom={organisation.nom}
                      fichier={organisation.fichier}
                      hauteur={organisation.hauteur}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
