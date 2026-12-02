import { Artwork } from './artwork';

export function Footer({
  legalNoticeUrl,
}: {
  legalNoticeUrl: string | undefined;
}) {
  return (
    <footer className="vitrine-footer">
      <div className="vitrine-footer-content">
        <a href="#contenu" aria-label="EPICC, retour en haut">
          <Artwork
            file="LogoEpicc.png"
            width={256}
            height={189}
            sizes="(max-width: 700px) 130px, (max-width: 1920px) 13.35vw, 256px"
          />
        </a>
        {legalNoticeUrl ? (
          <a className="vitrine-footer-legal" href={legalNoticeUrl}>
            Mentions légales
          </a>
        ) : (
          <span className="vitrine-footer-legal">Mentions légales</span>
        )}
      </div>
    </footer>
  );
}
