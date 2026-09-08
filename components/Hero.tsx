import Image from "next/image";
import { CALENDLY_URL, CTA_DECOUVERTE } from "@/lib/config";

/**
 * Hero : promesse centrale, deux appels à l'action, symbole discret.
 */
export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-marine pb-24 pt-36 text-white md:pb-32 md:pt-44"
    >
      {/* Symbole Sarabi en filigrane, très discret */}
      <div className="pointer-events-none absolute -right-20 top-1/2 hidden -translate-y-1/2 opacity-[0.07] md:block">
        <Image
          src="/symbole-sarabi.png"
          alt=""
          width={560}
          height={560}
          aria-hidden="true"
          priority
        />
      </div>

      <div className="relative mx-auto max-w-contenu px-6 lg:px-10">
        <div className="apparition max-w-3xl">
          <p className="surtitre">Conseil · Stratégie · Performance</p>

          <h1 className="mt-7 text-[2.1rem] font-bold leading-[1.12] tracking-[-0.02em] md:text-[3.4rem]">
            Transformer l&rsquo;analyse en décisions.
            <span className="block text-dore">Les décisions en résultats.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            J&rsquo;accompagne les dirigeants, entrepreneurs et organisations dans
            leurs enjeux de structuration, développement et performance.
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
            J&rsquo;analyse votre environnement, vos problématiques et vos ambitions
            pour construire des solutions adaptées, les mettre en œuvre, mesurer
            leur impact et les ajuster jusqu&rsquo;à obtenir le meilleur résultat
            possible.
          </p>

          <div className="mt-11 flex flex-col gap-3.5 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bouton-dore"
            >
              {CTA_DECOUVERTE}
            </a>
            <a
              href="#methode"
              className="bouton-contour border-white/35 text-white hover:border-dore hover:text-dore"
            >
              Voir ma méthode
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
