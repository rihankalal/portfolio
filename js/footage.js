(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Project loops: load only when near the screen, play only while visible.
  // With reduced motion they never autoplay; the poster shows and controls appear.
  const loops = [...document.querySelectorAll(".footage:not([hidden]) video[data-src]")];

  const load = (video) => {
    if (!video.src) video.src = video.dataset.src;
  };

  loops.forEach((video) => {
    if (video.dataset.poster) video.poster = video.dataset.poster;
  });

  if (reduceMotion) {
    loops.forEach((video) => {
      video.controls = true;
      video.addEventListener("play", () => load(video), { once: true });
      video.preload = "none";
    });
  } else if (loops.length) {
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          load(target);
          target.play().catch(() => {});
        } else {
          target.pause();
        }
      });
    }, { rootMargin: "200px 0px", threshold: 0.25 });
    loops.forEach((video) => watcher.observe(video));
  }
})();
