import { revealFilmPlayButton } from './film-play-button';
import { loopPhotos } from './photo-loop';

document.querySelectorAll<HTMLElement>('[data-photo-loop]').forEach(loopPhotos);
document
  .querySelectorAll<HTMLElement>('[data-film]')
  .forEach(revealFilmPlayButton);
