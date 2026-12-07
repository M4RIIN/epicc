import { instagramProfileUrl } from '../../content/instagram';
import type { SocialLinks } from '../../content/social';
import { Artwork } from './artwork';
import { OptionalLink } from './optional-link';

export function Footer({
  legalNoticeUrl,
  socialLinks,
}: {
  legalNoticeUrl: string | undefined;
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
        <div className="vitrine-footer-credits">
          <OptionalLink href={legalNoticeUrl}>Mentions légales</OptionalLink>
          <p>Site par @Nicolas Marin</p>
        </div>
        <nav className="vitrine-footer-social" aria-label="Réseaux sociaux">
          <ul>
            {networks.map(({ name, url }) => (
              <li key={name}>
                <OptionalLink href={url}>{name}</OptionalLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
