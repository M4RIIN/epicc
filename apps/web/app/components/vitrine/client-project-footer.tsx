import { ConsentSettingsButton } from './consent-settings-button';

type ClientProjectFooterProps = {
  homePath: string;
  name: string;
  description: string;
  contactLabel?: string;
};

export function ClientProjectFooter({
  homePath,
  name,
  description,
  contactLabel = 'Parlons de votre identité visuelle',
}: ClientProjectFooterProps) {
  return (
    <footer className="project-footer">
      <nav aria-label="Fil d’Ariane">
        <a href={homePath}>EPICC</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{name}</span>
      </nav>
      <h2>{name}</h2>
      <p>{description}</p>
      <a href={`${homePath}#projets`}>← Tous les projets</a>
      <a href={`${homePath}#contact`}>{contactLabel} ↗</a>
      <ConsentSettingsButton />
    </footer>
  );
}
