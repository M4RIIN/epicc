export function revealFilmPlayButton(frame: HTMLElement) {
  const video = frame.querySelector('video')!;
  const play = frame.querySelector<HTMLButtonElement>('.biches-film-play')!;
  video.controls = false;
  play.hidden = false;
  play.addEventListener('click', () => {
    play.hidden = true;
    video.controls = true;
    void video.play();
  });
}
