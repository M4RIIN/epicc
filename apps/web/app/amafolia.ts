import { playWhenVisible } from './film-autoplay';

document
  .querySelectorAll<HTMLVideoElement>('video[data-autoplay]')
  .forEach(playWhenVisible);
