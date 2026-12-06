(() => {
  const bar = document.querySelector(".progress");
  if (!bar) return;

  let queued = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--read", max > 0 ? (scrollY / max).toFixed(4) : 0);
    queued = false;
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
})();
