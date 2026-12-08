import { consentPolicyAnchor } from '../../content/consent';

export function ConsentBanner({
  legalNoticePath,
}: {
  legalNoticePath: string;
}) {
  return (
    <template id="consent-template">
      <section
        className="consent-banner"
        role="dialog"
        aria-labelledby="consent-title"
        aria-describedby="consent-description"
        tabIndex={-1}
      >
        <h2 id="consent-title">Vos choix sur les cookies</h2>
        <p id="consent-description">
          Avec votre accord, nous mesurons l’audience du site (Google Analytics)
          et nous affichons nos publications Instagram (Elfsight). Rien n’est
          chargé avant votre choix, que vous pouvez modifier à tout moment
          depuis « Gérer mes cookies » en bas de page.{' '}
          <a href={legalNoticePath + consentPolicyAnchor}>En savoir plus</a>
        </p>
        <form className="consent-details" id="consent-details" hidden>
          <label>
            <input type="checkbox" name="analytics" />
            Mesure d’audience (Google Analytics)
          </label>
          <label>
            <input type="checkbox" name="media" />
            Publications Instagram (Elfsight)
          </label>
          <button type="submit">Enregistrer mes choix</button>
        </form>
        <div className="consent-actions">
          <button type="button" data-consent-action="refuse">
            Tout refuser
          </button>
          <button type="button" data-consent-action="accept">
            Tout accepter
          </button>
          <button
            type="button"
            data-consent-action="customize"
            aria-expanded="false"
            aria-controls="consent-details"
          >
            Personnaliser
          </button>
        </div>
      </section>
    </template>
  );
}
