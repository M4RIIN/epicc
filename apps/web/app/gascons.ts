import { showCapsulesInViewer } from './capsule-viewer';
import { playWhenVisible } from './film-autoplay';

document
  .querySelectorAll<HTMLVideoElement>('video[data-autoplay]')
  .forEach(playWhenVisible);
document
  .querySelectorAll<HTMLDialogElement>('dialog[data-capsule-viewer]')
  .forEach(showCapsulesInViewer);
