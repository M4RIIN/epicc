import { playWhenVisible } from './film-autoplay';
import { loopPhotos } from './photo-loop';

document.querySelectorAll<HTMLElement>('[data-photo-loop]').forEach(loopPhotos);
document
  .querySelectorAll<HTMLVideoElement>('video[data-autoplay]')
  .forEach(playWhenVisible);
