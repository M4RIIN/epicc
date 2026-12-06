import {
  instagramProfileUrl,
  type InstagramPublication,
} from '../../content/instagram';
import { Artwork } from './artwork';

export function Instagram({
  publications,
}: {
  publications: InstagramPublication[];
}) {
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
        <ul>
          {publications.map(({ file, alt, url }) => (
            <li key={file}>
              <a href={url}>
                <Artwork
                  file={file}
                  width={228}
                  height={228}
                  sizes="(max-width: 900px) 28vw, 228px"
                  alt={alt}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
