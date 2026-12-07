import type { CSSProperties } from 'react';
import { Artwork } from './artwork';
import { FilmSoundToggle } from './film-sound';
import { useVitrineImage } from './media';

type FilmProps = {
  source: string | undefined;
  file: string;
  width: number;
  height: number;
  alt: string;
  eager?: boolean;
  floating?: boolean;
  controls?: boolean;
  soundToggle?: boolean;
  className?: string;
};

export function VitrineFilm({
  source,
  file,
  width,
  height,
  alt,
  eager = false,
  floating,
  controls = true,
  soundToggle = false,
  className,
}: FilmProps) {
  const { image } = useVitrineImage(file, width);
  if (!source) {
    return (
      <Artwork
        file={file}
        width={width}
        height={height}
        alt={alt}
        eager={eager}
        sizes={
          eager
            ? '95vw'
            : '(max-width: 900px) 86vw, (max-width: 1920px) 64vw, 1219px'
        }
      />
    );
  }

  return (
    <div
      className={className ? `vitrine-film ${className}` : 'vitrine-film'}
      data-floating-film={floating || undefined}
      style={{ '--film-ratio': `${width} / ${height}` } as CSSProperties}
    >
      <video
        src={source}
        poster={image}
        width={width}
        height={height}
        aria-label={alt}
        muted
        playsInline
        loop
        controls={controls}
        preload="none"
      />
      {soundToggle && <FilmSoundToggle />}
      {floating && (
        <button
          className="vitrine-film-close"
          type="button"
          aria-label="Fermer la vidéo"
        >
          ×
        </button>
      )}
    </div>
  );
}
