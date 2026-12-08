import { developerLinkedinUrl } from '../../content/developer';
import { instagramProfileUrl } from '../../content/instagram';
import type { SocialLinks } from '../../content/social';
import { Artwork } from './artwork';
import { ConsentSettingsButton } from './consent-settings-button';
import { OptionalLink } from './optional-link';

export function Footer({
  legalNoticePath,
  socialLinks,
}: {
  legalNoticePath: string;
  socialLinks: SocialLinks;
}) {
  const networks = [
    { name: 'Facebook', url: socialLinks.facebook },
    { name: 'Instagram', url: instagramProfileUrl },
    { name: 'LinkedIn', url: socialLinks.linkedin },
  ];
  return (
    <footer className="vitrine-footer">
      <div className="vitrine-footer-content">
        <a
          className="vitrine-footer-logo"
          href="#contenu"
          aria-label="EPICC, retour en haut"
        >
          <Artwork
            file="epicc-logo-blanc.png"
            width={80}
            height={61}
            sizes="(max-width: 900px) 120px, 80px"
          />
        </a>
        <nav className="vitrine-footer-social" aria-label="Réseaux sociaux">
          <ul>
            {networks.map(({ name, url }) => (
              <li key={name}>
                <OptionalLink href={url}>{name}</OptionalLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="vitrine-footer-credits">
          <a href={legalNoticePath}>Mentions légales</a>
          <ConsentSettingsButton />
          <p>
            Site par{' '}
            <a
              href={developerLinkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              @Nicolas Marin
            </a>
          </p>
        </div>
      </div>
      <Artwork
        className="vitrine-footer-visual"
        file="footer-sardines.png"
        width={600}
        height={236}
        sizes="(max-width: 900px) 100vw, 31vw"
      />
    </footer>
  );
}
