import type { ReactNode } from 'react';
import { Artwork } from '../components/vitrine/artwork';
import { ClientProjectFooter } from '../components/vitrine/client-project-footer';
import { ClientProjectNav } from '../components/vitrine/client-project-nav';
import { useVitrineImage } from '../components/vitrine/media';
import { clubDesBiches } from '../site';

const interventions = [
  'Événementiel et scénographie : organisation d’une journée réunissant 400 invités autour d’une compétition de golf, tombola et soirée de mécénat',
  'Graphisme : création de supports de communication',
  'Création de contenus : shooting photo portrait, et événement (photo, vidéo, drone)',
  'Social media : community management',
] as const;

type DayPhoto = { file: string; width: number; height: number; alt: string };

const dayPhotos: DayPhoto[] = [
  {
    file: 'golfeurs',
    width: 1600,
    height: 1064,
    alt: 'Cinq golfeurs posent avec leur sac sur le parcours',
  },
  {
    file: 'soiree-blanche',
    width: 1000,
    height: 1479,
    alt: 'Tirage de la tombola lors de la soirée en blanc',
  },
  {
    file: 'terrasse',
    width: 1600,
    height: 1064,
    alt: 'Invités réunis sur la terrasse du club-house',
  },
  {
    file: 'invitee',
    width: 1000,
    height: 1251,
    alt: 'Une invitée en robe blanche devant le club-house',
  },
  {
    file: 'bar',
    width: 1600,
    height: 1064,
    alt: 'Golfeurs accoudés au bar du club-house',
  },
  {
    file: 'parcours',
    width: 1600,
    height: 1064,
    alt: 'Deux joueurs tirent leur chariot le long du parcours',
  },
  {
    file: 'remise-des-prix',
    width: 1600,
    height: 1065,
    alt: 'Remise des prix devant les convives attablés',
  },
];

function DayPhotoList({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul className="biches-loop-set" aria-hidden={decorative || undefined}>
      {dayPhotos.map(({ file, width, height, alt }) => (
        <li key={file}>
          <Artwork
            file={`club-des-biches/club-des-biches-${file}.webp`}
            width={width}
            height={height}
            sizes="(width < 700px) 60vw, 26vw"
            alt={decorative ? '' : alt}
          />
        </li>
      ))}
    </ul>
  );
}

function LoopButton({
  action,
  label,
  children,
}: {
  action: 'previous' | 'pause' | 'next';
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="biches-round-button"
      data-loop-action={action}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}

function DayGallery() {
  return (
    <section
      className="biches-day"
      aria-labelledby="biches-day-title"
      data-photo-loop
    >
      <div className="biches-day-header">
        <h2 id="biches-day-title">La journée en images</h2>
        <div className="biches-loop-controls" hidden>
          <LoopButton action="previous" label="Photo précédente">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </LoopButton>
          <LoopButton action="pause" label="Mettre en pause le défilement">
            <path className="biches-icon-pause" d="M9 6v12m6-12v12" />
            <path className="biches-icon-play" d="m8 5 11 7-11 7z" />
          </LoopButton>
          <LoopButton action="next" label="Photo suivante">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </LoopButton>
        </div>
      </div>
      <div className="biches-loop-viewport">
        <DayPhotoList />
        <DayPhotoList decorative />
      </div>
    </section>
  );
}

function BichenessFilm({ source }: { source: string }) {
  const poster = useVitrineImage(
    'club-des-biches/club-des-biches-bicheness-affiche.webp',
    1600,
  ).image;
  return (
    <section className="biches-film" aria-labelledby="biches-film-title">
      <h2 id="biches-film-title">
        <span className="project-sr-only">Bicheness</span>
        <Artwork
          file="club-des-biches/club-des-biches-bicheness-lettrage.webp"
          width={537}
          height={332}
          sizes="(width < 700px) 40vw, 14vw"
        />
      </h2>
      <div className="biches-film-frame" data-film>
        <video
          src={source}
          poster={poster}
          aria-label="Vidéo de la journée Bicheness"
          controls
          playsInline
          preload="none"
        />
        <button
          type="button"
          className="biches-round-button biches-film-play"
          aria-label="Lire la vidéo Bicheness"
          hidden
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m8 5 11 7-11 7z" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default function ClubDesBiches({
  homePath,
  film,
}: {
  homePath: string;
  film: string;
}) {
  return (
    <main id="contenu" className="client-project biches">
      <article aria-labelledby="biches-title">
        <header className="biches-intro">
          <ClientProjectNav homePath={homePath} />
          <Artwork
            className="biches-cover"
            file={clubDesBiches.cover.file}
            width={1920}
            height={1208}
            sizes="100vw"
            alt={clubDesBiches.cover.alt}
            eager
          />
          <div className="biches-summary">
            <h1 id="biches-title">
              <span className="project-sr-only">{clubDesBiches.name}</span>
              <Artwork
                className="biches-lettering"
                file="projets-club-des-biches-lettrage.webp"
                width={800}
                height={236}
                sizes="(width < 700px) 86vw, 34vw"
              />
            </h1>
            <p className="biches-handle">Pour @leclubdesbiches</p>
            <p className="biches-presentation">
              Association d’hommes tous dirigeants d’entreprise, le Club des
              Biches est un club de golfeurs passionnés que j’accompagne depuis
              2 ans pour l’organisation de leur événement annuel : une
              compétition, suivie d’une soirée qui réunit 400 personnes.
              Créations graphiques, organisation de la journée et pilotage des
              prestataires, animation du compte Instagram.
            </p>
            <ul className="biches-interventions" aria-label="Interventions">
              {interventions.map((intervention) => (
                <li key={intervention}>{intervention}</li>
              ))}
            </ul>
          </div>
        </header>
        <BichenessFilm source={film} />
        <DayGallery />
        <section
          className="biches-directory"
          aria-labelledby="biches-directory-title"
        >
          <h2 id="biches-directory-title">L’annuaire des biches</h2>
          <div className="biches-directory-grid">
            <Artwork
              file="club-des-biches/club-des-biches-annuaire-couverture.webp"
              width={1280}
              height={1172}
              sizes="(width < 900px) 44vw, 28vw"
              alt="Couverture jaune de l’annuaire des Biches avec la photo des membres"
            />
            <Artwork
              file="club-des-biches/club-des-biches-annuaire-brochure.webp"
              width={1280}
              height={961}
              sizes="(width < 900px) 44vw, 28vw"
              alt="Annuaire ouvert sur le sommaire et les portraits des membres"
            />
            <Artwork
              className="biches-portraits"
              file="club-des-biches/club-des-biches-portraits.webp"
              width={1400}
              height={1546}
              sizes="(width < 900px) 88vw, 28vw"
              alt="Douze portraits des membres du club en veste bleu marine"
            />
          </div>
        </section>
        <ClientProjectFooter
          homePath={homePath}
          name={clubDesBiches.name}
          description={clubDesBiches.description}
          contactLabel="Parlons de votre événement"
        />
      </article>
    </main>
  );
}
