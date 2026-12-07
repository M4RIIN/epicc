const speakerBodyPath = 'M11 5 6 9H2v6h4l5 4V5Z';

export function FilmSoundToggle() {
  return (
    <button
      className="vitrine-film-sound"
      type="button"
      aria-label="Son de la vidéo"
      aria-pressed="false"
    >
      <svg
        className="vitrine-film-sound-off"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d={speakerBodyPath} />
        <path d="m22 9-6 6m0-6 6 6" />
      </svg>
      <svg
        className="vitrine-film-sound-on"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d={speakerBodyPath} />
        <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
      </svg>
    </button>
  );
}
