const scrollSpeedInPixelsPerSecond = 45;
const glideDurationInMilliseconds = 500;
const userScrollTolerance = 2;

type Glide = { from: number; to: number; startedAt: number };

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function loopButton(root: HTMLElement, action: string) {
  return root.querySelector<HTMLButtonElement>(
    `[data-loop-action="${action}"]`,
  )!;
}

export function loopPhotos(root: HTMLElement) {
  const viewport = root.querySelector<HTMLElement>('.biches-loop-viewport')!;
  const [firstSet, secondSet] =
    root.querySelectorAll<HTMLElement>('.biches-loop-set');
  const controls = root.querySelector<HTMLElement>('.biches-loop-controls')!;
  const pauseButton = loopButton(root, 'pause');
  const photoCount = firstSet!.children.length;

  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let held = false;
  let position = 0;
  let glide: Glide | undefined;
  let previousFrame: number | undefined;

  const loopWidth = () => secondSet!.offsetLeft - firstSet!.offsetLeft;
  const wrap = (value: number) => {
    const width = loopWidth();
    return ((value % width) + width) % width;
  };

  function showPauseState() {
    root.toggleAttribute('data-paused', paused);
    pauseButton.setAttribute(
      'aria-label',
      paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement',
    );
  }

  function glideBy(direction: 1 | -1) {
    glide = {
      from: position,
      to: position + (direction * loopWidth()) / photoCount,
      startedAt: performance.now(),
    };
  }

  function glidePosition(now: number, { from, to, startedAt }: Glide) {
    const progress = Math.min(
      (now - startedAt) / glideDurationInMilliseconds,
      1,
    );
    if (progress === 1) glide = undefined;
    return from + (to - from) * easeOut(progress);
  }

  function nextPosition(now: number, elapsed: number) {
    if (glide) return glidePosition(now, glide);
    if (paused || held) return position;
    return position + (scrollSpeedInPixelsPerSecond * elapsed) / 1000;
  }

  function advance(now: number) {
    position = wrap(nextPosition(now, now - (previousFrame ?? now)));
    previousFrame = now;
    viewport.scrollLeft = position;
    requestAnimationFrame(advance);
  }

  function followUserScroll() {
    if (glide) return;
    if (Math.abs(viewport.scrollLeft - position) > userScrollTolerance)
      position = wrap(viewport.scrollLeft);
  }

  const hold = () => (held = true);
  const release = () => (held = false);
  viewport.addEventListener('scroll', followUserScroll, { passive: true });
  viewport.addEventListener('pointerenter', hold);
  viewport.addEventListener('pointerleave', release);
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    showPauseState();
  });
  loopButton(root, 'previous').addEventListener('click', () => glideBy(-1));
  loopButton(root, 'next').addEventListener('click', () => glideBy(1));

  controls.hidden = false;
  showPauseState();
  requestAnimationFrame(advance);
}
