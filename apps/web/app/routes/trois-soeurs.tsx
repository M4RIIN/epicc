import { Artwork } from '../components/vitrine/artwork';
import { ClientProjectFooter } from '../components/vitrine/client-project-footer';
import { ClientProjectNav } from '../components/vitrine/client-project-nav';
import { troisSoeurs } from '../site';

export type TroisSoeursVideos = {
  reportage: string;
  macros: string;
  interview: string | undefined;
};

const interventions = [
  'Shooting photos et vidéos du restaurant',
  'Social media',
] as const;

function ProjectVideo({
  source,
  label,
  className,
}: {
  source: string | undefined;
  label: string;
  className: string;
}) {
  if (!source) return null;
  return (
    <video
      className={`soeurs-video ${className}`}
      src={source}
      aria-label={label}
      controls
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    />
  );
}

export default function TroisSoeurs({
  homePath,
  videos,
}: {
  homePath: string;
  videos: TroisSoeursVideos;
}) {
  return (
    <main id="contenu" className="client-project soeurs">
      <article aria-labelledby="soeurs-title">
        <header className="soeurs-intro">
          <ClientProjectNav homePath={homePath} />
          <h1 id="soeurs-title" className="project-sr-only">
            {troisSoeurs.name}
          </h1>
          <Artwork
            className="soeurs-cover"
            file={troisSoeurs.cover.file}
            width={1920}
            height={1493}
            sizes="100vw"
            alt={troisSoeurs.cover.alt}
            eager
          />
          <p className="soeurs-mission">
            Mission / création de contenus et réseaux sociaux
          </p>
          <ul className="soeurs-interventions" aria-label="Interventions">
            {interventions.map((intervention) => (
              <li key={intervention}>{intervention}</li>
            ))}
          </ul>
          <div className="soeurs-story">
            <p>
              Chaque mois, je propose des idées de shootings et de mises en
              scène pour tourner des réels vidéos.
              <br />
              L’enjeu : mettre en avant l’humain : les patrones, véritable
              figure des restaurants, les produits de la carte, l’équipe, les
              clients et les actualités en général.
            </p>
            <p>
              Les trois sœurs disposent d’un calendrier éditorial avec des
              recommandations de posts hebdomadaires.
            </p>
          </div>
          <Artwork
            className="soeurs-logo"
            file="trois-soeurs/trois-soeurs-logo.webp"
            width={630}
            height={529}
            sizes="(width < 1200px) 80vw, 33vw"
            alt="Dessin au trait de trois silhouettes de femmes"
          />
          <Artwork
            className="soeurs-lettering"
            file="trois-soeurs/trois-soeurs-lettrage.webp"
            width={733}
            height={178}
            sizes="(width < 1200px) 90vw, 38vw"
            alt="Création de contenus"
          />
        </header>
        <section className="soeurs-films" aria-label="Les vidéos">
          <ProjectVideo
            source={videos.reportage}
            label="Vidéo du reportage"
            className="soeurs-video-reportage"
          />
          <ProjectVideo
            source={videos.macros}
            label="Vidéo des macros"
            className="soeurs-video-macros"
          />
        </section>
        <h2 className="soeurs-feed-title">
          Feed Instagram @lestroisoeurs
        </h2>
        <section className="soeurs-grids" aria-label="Le feed en images">
          <figure className="soeurs-grid">
            <Artwork
              file="trois-soeurs/trois-soeurs-feed-gauche.webp"
              width={746}
              height={1326}
              sizes="(width < 1200px) 100vw, 39vw"
              alt="Neuf photos du feed : cocktails, plats, équipe en salle et clients en terrasse"
            />
            <Artwork
              className="soeurs-overlay soeurs-overlay-egg"
              file="trois-soeurs/trois-soeurs-feed-oeuf.webp"
              width={249}
              height={444}
              sizes="(width < 1200px) 33vw, 13vw"
              alt="Œuf au plat dans un cercle de cuisson"
            />
            <Artwork
              className="soeurs-overlay soeurs-overlay-team"
              file="trois-soeurs/trois-soeurs-feed-equipe.webp"
              width={250}
              height={442}
              sizes="(width < 1200px) 33vw, 13vw"
              alt="Les trois sœurs et une amie assises côte à côte"
            />
          </figure>
          <figure className="soeurs-grid">
            <Artwork
              file="trois-soeurs/trois-soeurs-feed-droite.webp"
              width={745}
              height={1324}
              sizes="(width < 1200px) 100vw, 39vw"
              alt="Neuf photos du feed : pancakes, couverts dorés, grains de café, boissons et frites de patate douce"
            />
          </figure>
        </section>
        <section className="soeurs-feed" aria-label="Les photos des clientes">
          <figure>
            <Artwork
              file="trois-soeurs/trois-soeurs-brunch.webp"
              width={735}
              height={1102}
              sizes="(width < 1200px) 100vw, 38vw"
              alt="Une cliente lit la carte en terrasse, devant l’ardoise du brunch de 9 h à 15 h 30"
            />
          </figure>
          <figure>
            <Artwork
              file="trois-soeurs/trois-soeurs-cafes.webp"
              width={732}
              height={1102}
              sizes="(width < 1200px) 100vw, 38vw"
              alt="Deux cafés en forme de cœur, photographiés par une cliente avec son téléphone"
            />
          </figure>
        </section>
        {videos.interview && (
          <section className="soeurs-interview" aria-label="L’interview">
            <ProjectVideo
              source={videos.interview}
              label="Vidéo de l’interview"
              className="soeurs-video-interview"
            />
          </section>
        )}
        <ClientProjectFooter
          homePath={homePath}
          name={troisSoeurs.name}
          description={troisSoeurs.description}
          contactLabel="Parlons de vos réseaux sociaux"
        />
      </article>
    </main>
  );
}
