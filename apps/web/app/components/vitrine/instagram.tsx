import { Artwork } from './artwork';
import { OptionalLink } from './optional-link';

const latestPublications = [
  {
    file: 'trois-soeurs/trois-soeurs-brunch.webp',
    alt: 'Une cliente prend son brunch en terrasse aux Trois Sœurs',
  },
  {
    file: 'amafolia/amafolia-serviette.webp',
    alt: 'Serviette en papier imprimée du logo Amafolia',
  },
  {
    file: 'origin/origin-tshirt-poulpe.webp',
    alt: 'Dos d’un t-shirt vert imprimé du poulpe d’Origin',
  },
];

export function Instagram({ profileUrl }: { profileUrl: string | undefined }) {
  return (
    <section
      className="vitrine-instagram"
      id="instagram"
      aria-labelledby="instagram-title"
    >
      <h2 id="instagram-title">
        <OptionalLink className="vitrine-instagram-follow" href={profileUrl}>
          Suivez-moi sur Instagram
        </OptionalLink>
      </h2>
      <div className="vitrine-instagram-feed">
        <h3>Dernières publications</h3>
        <ul>
          {latestPublications.map(({ file, alt }) => (
            <li key={file}>
              <Artwork
                file={file}
                width={228}
                height={228}
                sizes="(max-width: 900px) 28vw, 228px"
                alt={alt}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
