(() => {
  const wrap = document.querySelector(".markwrap");
  if (!wrap) return;
  const buttons = [...wrap.querySelectorAll("button.sticker")];
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  let pinned = null;

  const cardOf = (btn) => document.getElementById(btn.getAttribute("aria-controls"));

  const place = (btn, card) => {
    const w = wrap.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const gap = 10;
    let left = b.left - w.left + b.width / 2 - card.offsetWidth / 2;
    left = Math.max(0, Math.min(left, w.width - card.offsetWidth));
    card.style.left = `${left}px`;
    card.style.top = `${b.bottom - w.top + gap}px`;
  };

  const open = (btn) => {
    buttons.forEach((other) => { if (other !== btn) close(other); });
    const card = cardOf(btn);
    card.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    place(btn, card);
  };

  const close = (btn) => {
    cardOf(btn).hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (pinned === btn) pinned = null;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pinned === btn) return close(btn);
      open(btn);
      pinned = btn;
    });
    if (canHover) {
      const card = cardOf(btn);
      let timer;
      const later = () => { timer = setTimeout(() => { if (!pinned) close(btn); }, 150); };
      const keep = () => clearTimeout(timer);
      btn.addEventListener("pointerenter", () => { keep(); if (!pinned) open(btn); });
      btn.addEventListener("pointerleave", later);
      card.addEventListener("pointerenter", keep);
      card.addEventListener("pointerleave", later);
    }
  });

  document.addEventListener("click", (e) => {
    if (pinned && !pinned.contains(e.target) && !cardOf(pinned).contains(e.target)) close(pinned);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const openBtn = buttons.find((b) => b.getAttribute("aria-expanded") === "true");
    if (openBtn) { close(openBtn); openBtn.focus(); }
  });
  addEventListener("resize", () => buttons.forEach((b) => b.getAttribute("aria-expanded") === "true" && place(b, cardOf(b))));
})();
