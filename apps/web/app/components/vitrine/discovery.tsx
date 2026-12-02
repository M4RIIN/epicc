import { VitrineFilm } from './film';

export function Discovery({ film }: { film: string | undefined }) {
  return (
    <section className="vitrine-discovery" aria-labelledby="discovery-title">
      <h2 id="discovery-title">Découvrez Épicc, mon univers et mes clients</h2>
      <div className="vitrine-discovery-film">
        <VitrineFilm
          source={film}
          file="portrait-manifeste.webp"
          width={1219}
          height={683}
          alt="Chloé à vélo dans les rues de Toulouse."
          floating
        />
      </div>
    </section>
  );
}
