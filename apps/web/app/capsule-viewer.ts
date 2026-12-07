export function showCapsulesInViewer(viewer: HTMLDialogElement) {
  const video = viewer.querySelector('video')!;

  function open(capsule: HTMLButtonElement) {
    viewer.setAttribute('aria-label', capsule.dataset.capsuleTitle!);
    video.src = capsule.dataset.capsule!;
    viewer.showModal();
    void video.play();
  }

  function unload() {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  document
    .querySelectorAll<HTMLButtonElement>('button[data-capsule]')
    .forEach((capsule) =>
      capsule.addEventListener('click', () => open(capsule)),
    );
  viewer
    .querySelector('[data-capsule-close]')!
    .addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', unload);
}
