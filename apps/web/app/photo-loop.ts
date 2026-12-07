const scrollSpeedInPixelsPerSecond = 45;
const userScrollTolerance = 2;

export function loopPhotos(root: HTMLElement) {
  const viewport = root.querySelector<HTMLElement>('.biches-loop-viewport')!;
  const [firstSet, secondSet] =
    root.querySelectorAll<HTMLElement>('.biches-loop-set');
  const prefersReducedMotion = matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  let held = false;
  let position = 0;
  let previousFrame: number | undefined;

  const loopWidth = () => secondSet!.offsetLeft - firstSet!.offsetLeft;
  const wrap = (value: number) => {
    const width = loopWidth();
    return ((value % width) + width) % width;
  };

  function nextPosition(elapsed: number) {
    if (held) return position;
    return position + (scrollSpeedInPixelsPerSecond * elapsed) / 1000;
  }

  function advance(now: number) {
    position = wrap(nextPosition(now - (previousFrame ?? now)));
    previousFrame = now;
    viewport.scrollLeft = position;
    requestAnimationFrame(advance);
  }

  function followUserScroll() {
    if (Math.abs(viewport.scrollLeft - position) > userScrollTolerance)
      position = wrap(viewport.scrollLeft);
  }

  viewport.addEventListener('scroll', followUserScroll, { passive: true });
  viewport.addEventListener('pointerenter', () => (held = true));
  viewport.addEventListener('pointerleave', () => (held = false));

  if (!prefersReducedMotion) requestAnimationFrame(advance);
}
