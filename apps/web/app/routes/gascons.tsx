import type { CSSProperties } from 'react';
import { Artwork } from '../components/vitrine/artwork';
import { ClientProjectFooter } from '../components/vitrine/client-project-footer';
import { ClientProjectNav } from '../components/vitrine/client-project-nav';
import { gascons } from '../site';

const interventions = [
  'Accompagnement en stratégie : ateliers de positionnement de marque avec les éleveurs et élus de la race',
  'Création d’une identité visuelle et déclinaison du logo en divers supports',
  'Shooting photos et vidéos sur des événements, dans les fermes',
] as const;

const letteringCopiesPerRow = [3, 4] as const;

const applicationRows = [
  [
    ['gant', 448, 'Pièce de bœuf sous vide tenue d’une main gantée'],
    ['assiettes', 423, 'Assiettes blanches marquées du logo Gascons'],
    ['papier', 433, 'Deux pièces de bœuf sur un papier boucher imprimé'],
    ['etiquette', 441, 'Étiquette La Grise suspendue à une tringle'],
  ],
  [
    ['cartes', 439, 'Cartes de visite Gascons dans un plateau en argent'],
    ['paquet', 423, 'Paquet emballé dans le papier boucher Gascons'],
    ['sac', 433, 'Sac noir au logo Gascons porté à la main'],
    ['tablier', 443, 'Tablier brodé Gascons suspendu à un cintre'],
  ],
] as const;

const capsuleGroupIsDuplicate = [false, true, true] as const;

export type GasconsCapsules = Record<'quentin' | 'nicolas' | 'daniel', string>;

const capsuleSpeakers = [
  ['quentin', 'Capsule vidéo de Quentin sur le bœuf gascon'],
  ['nicolas', 'Capsule vidéo de Nicolas sur le pastoralisme'],
  ['daniel', 'Capsule vidéo de Daniel sur l’élevage gascon'],
] as const;

const palette = [
  ['Violet profond', '#2d1f53'],
  ['Lavande', '#bba5cb'],
  ['Crème', '#f1ecde'],
  ['Noir', '#000'],
] as const;

function GasconsLettering() {
  return (
    <div className="gascons-lettering" aria-hidden="true">
      {letteringCopiesPerRow.map((copies, row) => (
        <div className="gascons-lettering-row" key={row}>
          {Array.from({ length: copies }, (_, index) => (
            <Artwork
              key={index}
              file="gascons/gascons-lettrage.webp"
              width={625}
              height={129}
              sizes="33vw"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function ApplicationRow({
  photos,
}: {
  photos: (typeof applicationRows)[number];
}) {
  return (
    <div className="gascons-applications-row">
      {photos.map(([name, width, alt]) => (
        <Artwork
          key={name}
          file={`gascons/gascons-${name}.webp`}
          width={width}
          height={630}
          sizes={`(width < 700px) 46vw, ${width / 19.2}vw`}
          alt={alt}
        />
      ))}
    </div>
  );
}

function CapsuleCarousel({ capsules }: { capsules: GasconsCapsules }) {
  return (
    <div className="gascons-capsules">
      <div className="gascons-capsules-track">
        {capsuleGroupIsDuplicate.map((duplicate, index) => (
          <div
            className="gascons-capsules-group"
            key={index}
            aria-hidden={duplicate || undefined}
          >
            {capsuleSpeakers.map(([speaker, title]) => (
              <button
                key={speaker}
                type="button"
                className="gascons-capsule"
                aria-label={`Regarder en grand avec le son : ${title}`}
                tabIndex={duplicate ? -1 : undefined}
                data-capsule={capsules[speaker]}
                data-capsule-title={title}
              >
                <video
                  src={capsules[speaker]}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  data-autoplay
                />
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function CapsuleViewer() {
  return (
    <dialog
      className="gascons-capsule-viewer"
      aria-label="Capsule vidéo"
      data-capsule-viewer
    >
      <button
        type="button"
        className="gascons-capsule-close"
        data-capsule-close
      >
        Fermer
      </button>
      <video controls playsInline />
    </dialog>
  );
}

export default function Gascons({
  homePath,
  film,
  capsules,
}: {
  homePath: string;
  film: string;
  capsules: GasconsCapsules;
}) {
  return (
    <main id="contenu" className="client-project gascons">
      <article aria-labelledby="gascons-title">
        <header className="gascons-intro">
          <ClientProjectNav homePath={homePath} />
          <h1 id="gascons-title" className="project-sr-only">
            Gascons
          </h1>
          <Artwork
            className="gascons-circle"
            file="gascons/gascons-cercle.webp"
            width={532}
            height={345}
            eager
          />
          <div className="gascons-interventions">
            <ul aria-label="Interventions">
              {interventions.map((intervention) => (
                <li key={intervention}>{intervention}</li>
              ))}
            </ul>
            <p>Pour @gasconnedespyrénées.</p>
          </div>
        </header>
        <GasconsLettering />
        <video
          className="gascons-film"
          src={film}
          aria-label="Animation du logo Gascons, depuis 1997"
          controls
          loop
          playsInline
          preload="metadata"
          data-autoplay
        />
        <section className="gascons-labels" aria-label="Labels et reportage">
          <Artwork
            className="gascons-pyrenees"
            file="gascons/gascons-pyrenees.webp"
            width={360}
            height={540}
            sizes="(width < 700px) 46vw, 19vw"
            alt={gascons.cover.alt}
          />
          <Artwork
            className="gascons-la-grise"
            file="gascons/gascons-la-grise.webp"
            width={416}
            height={583}
            sizes="(width < 700px) 46vw, 22vw"
            alt="Étiquette La Grise, Gasconne des Pyrénées, en lavande"
          />
          <Artwork
            className="gascons-le-boeuf"
            file="gascons/gascons-le-boeuf.webp"
            width={476}
            height={444}
            sizes="(width < 700px) 46vw, 25vw"
            alt="Étiquette Le Bœuf, le vrai bœuf Label Rouge, Gasconne des Pyrénées, en violet"
          />
          <Artwork
            className="gascons-boucher"
            file="gascons/gascons-boucher.webp"
            width={383}
            height={574}
            sizes="(width < 700px) 46vw, 20vw"
            alt="Boucher présentant une pièce de bœuf Gasconne"
          />
        </section>
        <ul className="gascons-palette" aria-label="Couleurs de la marque">
          {palette.map(([name, colour]) => (
            <li key={name} style={{ '--swatch': colour } as CSSProperties}>
              <span className="project-sr-only">{name}</span>
            </li>
          ))}
        </ul>
        <div className="gascons-brand">
          <section
            className="gascons-breed"
            aria-label="Faire connaître la race gasconne"
          >
            <p>
              Un des enjeux en parallèle : faire connaître la race gasconne des
              Pyrénées.
            </p>
            <p>
              Nous avons d’abord conçu une capsule de vidéos qui ont été
              présentées au Salon de l’agriculture en 2026. L’enjeu : faire
              connaître la race, sensibiliser au pastoralisme et aux enjeux de
              la consommation de viande.
            </p>
          </section>
          <CapsuleCarousel capsules={capsules} />
          <CapsuleViewer />
          <Artwork
            className="gascons-logo"
            file="gascons/gascons-logo.webp"
            width={656}
            height={406}
            sizes="(width < 700px) 80vw, 34vw"
            alt="Logo Gascons, depuis 1997"
          />
        </div>
        <section
          className="gascons-applications"
          aria-label="Déclinaisons du logo"
        >
          {applicationRows.map((photos) => (
            <ApplicationRow key={photos[0][0]} photos={photos} />
          ))}
        </section>
        <ClientProjectFooter
          homePath={homePath}
          name={gascons.name}
          description={gascons.description}
        />
      </article>
    </main>
  );
}
