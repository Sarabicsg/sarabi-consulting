import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/config";

/**
 * Appel à l'action final : bloc premium avec prise de rendez-vous Calendly
 * (nouvel onglet) et adresse de contact.
 */
export default function AppelAction() {
  return (
    <section id="contact" className="bg-marine py-24 text-white md:py-32">
      <div className="mx-auto max-w-contenu px-6 text-center">
        <span className="ligne-doree mx-auto mb-8" aria-hidden="true" />
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
          Vous avez une ambition forte. Construisons la stratégie qui lui
          permettra de durer.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80">
          Réservez un premier échange afin de nous présenter votre projet, vos
          enjeux et vos objectifs.
        </p>

        <div className="mt-10">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-sm bg-dore px-10 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Prendre rendez-vous
          </a>
        </div>

        <p className="mt-8 text-sm text-white/70">
          Ou par e-mail&nbsp;:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-dore underline-offset-4 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
