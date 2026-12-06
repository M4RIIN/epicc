const visibleShare = 0.5;

export function playWhenVisible(video: HTMLVideoElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  video.muted = true;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry!.isIntersecting) return;
      observer.disconnect();
      void video.play();
    },
    { threshold: visibleShare },
  );
  observer.observe(video);
}
