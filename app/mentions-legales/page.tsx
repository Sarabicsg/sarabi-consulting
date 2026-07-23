import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Mentions légales | Sarabi Consulting",
  description: "Mentions légales du site sarabi-consulting.com.",
};

/**
 * Page des mentions légales.
 * ⚠️ À COMPLÉTER avant publication : forme juridique, SIREN, adresse du siège,
 * directeur de la publication et hébergeur.
 */
export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales">
      <h2 className="text-lg font-bold text-marine">Éditeur du site</h2>
      <p>
        Le site sarabi-consulting.com est édité par {SITE_NAME}.
        <br />
        [À compléter&nbsp;: forme juridique, capital social, numéro SIREN,
        adresse du siège social.]
      </p>

      <h2 className="text-lg font-bold text-marine">Directeur de la publication</h2>
      <p>Nalyssa Kololo.</p>

      <h2 className="text-lg font-bold text-marine">Contact</h2>
      <p>
        Adresse e-mail&nbsp;:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-dore underline-offset-4 hover:underline">
          {CONTACT_EMAIL}
        </a>
      </p>

      <h2 className="text-lg font-bold text-marine">Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut,
        CA 91789, États-Unis — vercel.com.
      </p>

      <h2 className="text-lg font-bold text-marine">Propriété intellectuelle</h2>
      <p>
        L&rsquo;ensemble des contenus du site (textes, logos, éléments
        graphiques) est la propriété exclusive de {SITE_NAME}, sauf mention
        contraire. Toute reproduction sans autorisation préalable est interdite.
      </p>
    </PageLegale>
  );
}
