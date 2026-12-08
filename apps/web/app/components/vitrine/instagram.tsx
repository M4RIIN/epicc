import {
  elfsightInstagramFeed,
  instagramProfileUrl,
} from '../../content/instagram';

export function Instagram() {
  return (
    <section
      className="vitrine-instagram"
      id="instagram"
      aria-labelledby="instagram-title"
    >
      <h2 id="instagram-title">
        <a className="vitrine-instagram-follow" href={instagramProfileUrl}>
          Suivez-moi sur Instagram
        </a>
      </h2>
      <div className="vitrine-instagram-feed">
        <h3>Dernières publications</h3>
        <div
          className="vitrine-instagram-consent"
          data-consent-media
          data-platform-script={elfsightInstagramFeed.platformScript}
          data-app-class={elfsightInstagramFeed.appClassName}
        >
          <p>
            Le flux des publications est fourni par Elfsight et n’est affiché
            qu’avec votre accord.
          </p>
          <button type="button" data-consent-settings hidden>
            Choisir mes cookies
          </button>
        </div>
      </div>
    </section>
  );
}
