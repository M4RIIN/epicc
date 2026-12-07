import type { CSSProperties } from 'react';
import { Artwork } from '../components/vitrine/artwork';
import { ClientProjectFooter } from '../components/vitrine/client-project-footer';
import { ClientProjectNav } from '../components/vitrine/client-project-nav';
import { origin } from '../site';

const missions = [
  'Mission / Lancement d’une nouvelle marque',
  'Création de contenus',
  'Identité visuelle',
  'Réseaux sociaux',
] as const;

const interventions = [
  'Accompagnement en stratégie : positionnement, audit et benchmark',
  'Création d’une identité visuelle et déclinaison du logo en divers supports',
  'Création de contenus : photos et vidéos',
  'Social media',
] as const;

type Placement = { x: number; y: number; width: number };

type Tile = Placement & {
  label: string;
  file: string;
  height: number;
  alt: string;
  labelGap: number;
};

const tiles: Tile[] = [
  {
    label: 'Dégustation',
    file: 'degustation',
    x: 152,
    y: 168,
    width: 401,
    height: 601,
    labelGap: 55,
    alt: 'Dégustation de vin blanc sur la terrasse d’Origin',
  },
  {
    label: 'Événements',
    file: 'evenements',
    x: 701,
    y: 321,
    width: 398,
    height: 597,
    labelGap: 55,
    alt: 'Convives qui discutent devant Origin',
  },
  {
    label: 'La planche',
    file: 'planche',
    x: 1237,
    y: 58,
    width: 413,
    height: 642,
    labelGap: 58,
    alt: 'Planche de charcuterie et de fromages',
  },
  {
    label: 'Cocktails',
    file: 'cocktails',
    x: 152,
    y: 880,
    width: 391,
    height: 586,
    labelGap: 75,
    alt: 'Plateau de deux cocktails verts glacés',
  },
  {
    label: 'Saint-Étienne',
    file: 'saint-etienne',
    x: 704,
    y: 1037,
    width: 395,
    height: 592,
    labelGap: 57,
    alt: 'Clocher de la cathédrale Saint-Étienne au coucher du soleil',
  },
  {
    label: 'Ateliers',
    file: 'ateliers',
    x: 1257,
    y: 850,
    width: 413,
    height: 642,
    labelGap: 70,
    alt: 'Participante d’un atelier qui présente une tasse en céramique',
  },
];

function place({ x, y, width }: Placement): CSSProperties {
  return { '--x': x, '--y': y, '--w': width } as CSSProperties;
}

function CollageTile({ tile }: { tile: Tile }) {
  const { label, file, width, height, alt, labelGap } = tile;
  return (
    <figure
      className="origin-tile"
      style={{ ...place(tile), '--gap': labelGap } as CSSProperties}
    >
      <figcaption>{label}</figcaption>
      <Artwork
        file={`origin/origin-${file}.webp`}
        width={width}
        height={height}
        sizes="(width < 1200px) 46vw, 22vw"
        alt={alt}
      />
    </figure>
  );
}

export default function Origin({ homePath }: { homePath: string }) {
  return (
    <main id="contenu" className="client-project origin">
      <article aria-labelledby="origin-title">
        <header className="origin-intro">
          <ClientProjectNav homePath={homePath} />
          <h1 id="origin-title" className="project-sr-only">
            Origin
          </h1>
          <Artwork
            className="origin-cover"
            file={origin.cover.file}
            width={1920}
            height={1040}
            sizes="100vw"
            alt={origin.cover.alt}
            eager
          />
          <ul className="origin-missions" aria-label="Missions">
            {missions.map((mission) => (
              <li key={mission}>{mission}</li>
            ))}
          </ul>
          <div className="origin-interventions">
            <ul aria-label="Interventions">
              {interventions.map((intervention) => (
                <li key={intervention}>{intervention}</li>
              ))}
            </ul>
            <p>Pour @Hugo.</p>
          </div>
          <div className="origin-testimony">
            <p>
              Premier client d’Épicc, j’ai accompagné Hugo et Gabriel dans la
              construction de la cave dès ses débuts.
            </p>
            <p>
              Nous avons décidé du concept, sélectionné les vignerons, réfléchi
              à la décoration et à l’aménagement de la cave.
            </p>
          </div>
        </header>
        <section className="origin-portraits" aria-label="Gab et la cave">
          <figure className="origin-portrait">
            <Artwork
              file="origin/origin-gab.webp"
              width={746}
              height={1119}
              sizes="(width < 1200px) 100vw, 39vw"
              alt="Gab, une bouteille de vin à la main, dans la cave d’Origin"
            />
            <figcaption>Gab, véritable figure de la cave</figcaption>
          </figure>
          <figure className="origin-portrait origin-terrace">
            <div className="origin-photo">
              <Artwork
                file="origin/origin-cafe.webp"
                width={763}
                height={1122}
                sizes="(width < 1200px) 100vw, 40vw"
                alt="Terrasse d’Origin face à la cathédrale Saint-Étienne, un client lit assis près d’un tonneau"
              />
              <Artwork
                className="origin-lettering"
                file="origin/origin-lettrage-cafe.webp"
                width={654}
                height={209}
                sizes="(width < 1200px) 86vw, 34vw"
              />
            </div>
            <figcaption>Cave, café, bar, et lieu de vie</figcaption>
          </figure>
        </section>
        <section className="origin-collage" aria-label="La vie chez Origin">
          <Artwork
            className="origin-signature"
            file="origin/origin-signature.webp"
            width={301}
            height={175}
            sizes="(width < 1200px) 50vw, 16vw"
            alt="Signature Origin"
          />
          {tiles.map((tile) => (
            <CollageTile key={tile.file} tile={tile} />
          ))}
        </section>
        <section className="origin-merchandising" aria-label="Les vêtements">
          <div className="origin-story">
            <p>
              Nous avons conçu un lieu simple et convivial, où on découvre, et
              où tout se partage.
            </p>
            <p>
              Une carte simple, de produits bruts, locaux que l’on assaisonne à
              la sauce Origin.
            </p>
            <p>
              Le poulpe et le hot dog sont devenus des produits phare de la
              cave. C’est pourquoi quand il a fallu réfléchir au design des
              t-shirts Origin... le choix a été vite fait.
            </p>
          </div>
          <Artwork
            className="origin-poulpe"
            file="origin/origin-tshirt-poulpe.webp"
            width={817}
            height={1020}
            sizes="(width < 1200px) 100vw, 43vw"
            alt="T-shirt vert Le Poulpe porté de dos au milieu des cartons de la cave"
          />
          <Artwork
            className="origin-pull-vert"
            file="origin/origin-pull-vert.webp"
            width={502}
            height={595}
            sizes="(width < 1200px) 46vw, 26vw"
            alt="Pull vert Origin sur un cintre"
          />
          <Artwork
            className="origin-pull-rouge"
            file="origin/origin-pull-rouge.webp"
            width={592}
            height={576}
            sizes="(width < 1200px) 46vw, 31vw"
            alt="Pull rouge Origin posé à plat"
          />
          <Artwork
            className="origin-hot-dog"
            file="origin/origin-hot-dog.webp"
            width={761}
            height={1091}
            sizes="(width < 1200px) 100vw, 40vw"
            alt="Pull rouge Le Hot-Dog porté de dos au comptoir du bar"
          />
          <Artwork
            className="origin-logo"
            file="origin/origin-logo.svg"
            width={450}
            height={144}
            alt="Logo Origin"
          />
        </section>
        <ClientProjectFooter
          homePath={homePath}
          name={origin.name}
          description={origin.description}
        />
      </article>
    </main>
  );
}
