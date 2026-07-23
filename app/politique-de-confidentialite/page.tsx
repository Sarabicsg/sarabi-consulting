import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Sarabi Consulting",
  description: "Politique de confidentialité du site sarabi-consulting.com.",
};

/**
 * Page de politique de confidentialité.
 * ⚠️ À RELIRE ET COMPLÉTER avant publication selon vos traitements réels
 * (Calendly, formulaire, outils de mesure d'audience éventuels).
 */
export default function PolitiqueDeConfidentialite() {
  return (
    <PageLegale titre="Politique de confidentialité">
      <h2 className="text-lg font-bold text-marine">Données collectées</h2>
      <p>
        Le site sarabi-consulting.com ne collecte pas de données personnelles
        directement. La prise de rendez-vous s&rsquo;effectue via l&rsquo;outil
        Calendly, soumis à sa propre politique de confidentialité. Les échanges
        par e-mail sont traités de manière confidentielle par {SITE_NAME}.
      </p>

      <h2 className="text-lg font-bold text-marine">Cookies</h2>
      <p>
        Le site n&rsquo;utilise pas de cookies de suivi publicitaire.
        [À compléter si des outils de mesure d&rsquo;audience sont ajoutés.]
      </p>

      <h2 className="text-lg font-bold text-marine">Vos droits</h2>
      <p>
        Conformément au Règlement général sur la protection des données (RGPD),
        vous disposez d&rsquo;un droit d&rsquo;accès, de rectification et de
        suppression des données vous concernant. Pour exercer ces droits,
        contactez-nous à l&rsquo;adresse&nbsp;:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-dore underline-offset-4 hover:underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </PageLegale>
  );
}
