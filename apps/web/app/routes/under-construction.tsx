import { Artwork } from '../components/vitrine/artwork';
import { ClientProjectNav } from '../components/vitrine/client-project-nav';

export default function UnderConstruction({
  homePath,
  name,
}: {
  homePath: string;
  name: string;
}) {
  return (
    <main id="contenu" className="client-project under-construction">
      <ClientProjectNav homePath={homePath} />
      <h1 className="project-sr-only">{name}</h1>
      <Artwork
        className="under-construction-message"
        file="en-preparation.svg"
        width={433}
        height={191}
        sizes="(width < 700px) 80vw, 433px"
        alt="Patiente, EPICC mijote cette page."
        eager
      />
    </main>
  );
}
