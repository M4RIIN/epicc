import { ConsentSettingsButton } from '../components/vitrine/consent-settings-button';
import { legalSections } from '../content/legal-notice';

export default function LegalNotice({ homePath }: { homePath: string }) {
  return (
    <div className="legal-notice">
      <header>
        <a href={homePath}>← EPICC</a>
      </header>
      <main id="contenu">
        <h1>Mentions légales</h1>
        {legalSections.map(({ id, title, paragraphs }) => (
          <section key={title} id={id}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p>
          <ConsentSettingsButton />
        </p>
      </main>
    </div>
  );
}
