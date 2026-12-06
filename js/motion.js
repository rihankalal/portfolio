(() => {
  const root = document.documentElement;
  const done = () => root.classList.remove("motion");
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return done();

  const stickers = [...document.querySelectorAll(".sticker")];
  const lines = [...document.querySelectorAll(".sticker--lap text")];

  // Laptop: type the command, count each attack type down to 0, then flash the result.
  const before = [...document.querySelectorAll(".leaks tbody td.was")].map((td) => parseInt(td.textContent, 10));
  const counts = lines.slice(1, 5).map((el, i) => {
    const [, label, total] = el.textContent.match(/^(.*?)\s*0\/(\d+)$/) || [];
    return { el, label, total, from: before[i] ?? +total };
  });
  const command = lines[0] ? lines[0].textContent : "";
  const result = lines[5];

  // If the script arrives late (slow phone), skip the intro rather than hide things that are already on screen.
  const late = !root.classList.contains("motion") || performance.now() > 1400;
  const intro = gsap.timeline({ delay: 0.1, paused: late });
  if (!late) {
    gsap.set(stickers, { opacity: 0 });
    if (lines[0]) lines[0].textContent = "$";
    counts.forEach((c) => { c.el.style.opacity = 0; });
    if (result) gsap.set(result, { opacity: 0, fill: "#eef3e8" });
  }
  done();

  if (!late) {
    const tilt = stickers.map((el) => gsap.getProperty(el, "rotation"));
    intro.fromTo(stickers,
      { opacity: 0, y: -48, scale: 1.3, rotation: (i) => tilt[i] + 14 },
      { opacity: 1, y: 0, scale: 1, rotation: (i) => tilt[i], duration: 0.36, ease: "back.out(2.4)", stagger: 0.1 });

    const typed = { n: 1 };
    intro.to(typed, {
      n: command.length, duration: 0.3, ease: "none",
      onUpdate: () => { lines[0].textContent = command.slice(0, Math.round(typed.n)); },
    }, 0.4);

    counts.forEach((c, i) => {
      const state = { v: c.from };
      const draw = () => { c.el.textContent = `${c.label} ${Math.round(state.v)}/${c.total}`; };
      intro.add(() => { draw(); c.el.style.opacity = 1; }, 0.72 + i * 0.06);
      intro.to(state, { v: 0, duration: 0.32, ease: "power2.in", onUpdate: draw }, 0.72 + i * 0.06);
    });

    if (result) {
      intro.set(result, { opacity: 1 }, 1.2);
      intro.to(result, { fill: "#d4f25a", duration: 0.12, repeat: 1, yoyo: true }, 1.2);
      intro.set(result, { fill: "#d4f25a" }, 1.45);
    }
  }

  // Stickers lean slightly toward the pointer on devices with a mouse.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const movers = stickers.map((el, i) => ({
      x: gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" }),
      depth: [10, 6, 12, 8][i] || 8,
    }));
    const drift = () => addEventListener("pointermove", (e) => {
      const dx = e.clientX / innerWidth - 0.5;
      const dy = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => { m.x(dx * m.depth); m.y(dy * m.depth); });
    }, { passive: true });
    if (late) drift(); else intro.eventCallback("onComplete", drift);
  }

  // Results: strike the old number, then run the new one to its final value.
  const fmt = (v, unit) => `${Math.round(v)}${unit}`;
  const split = (el) => {
    const final = el.textContent;
    el.innerHTML = `<span class="visually-hidden">${final}</span><span aria-hidden="true"></span>`;
    return el.lastElementChild;
  };
  const runs = [];

  document.querySelectorAll(".leaks").forEach((table) => {
    const was = [...table.querySelectorAll("td.was")];
    const now = [...table.querySelectorAll("tbody td:not(.was), tfoot td.now")];
    runs.push({ trigger: table, was, now: now.map((el, i) => {
      const final = el.textContent;
      const [, n, rest] = final.match(/^(\d+)(.*)$/);
      const start = parseInt(was[i].textContent, 10);
      return { el, final, to: +n, from: start, unit: rest };
    }) });
  });

  document.querySelectorAll(".score__pair").forEach((pair) => {
    const was = pair.querySelector(".was");
    const el = pair.querySelector(".now");
    const final = el.textContent;
    el.style.minWidth = `${el.offsetWidth}px`;
    runs.push({ trigger: pair, was: [was], now: [{ el, final, to: parseFloat(final), from: parseFloat(was.textContent), unit: "%" }] });
  });

  runs.forEach((r) => {
    r.was.forEach((el) => { el.innerHTML = `<s class="strike">${el.textContent}</s>`; });
    r.now.forEach((n) => { n.view = split(n.el); n.view.textContent = fmt(n.from, n.unit); });
  });

  const ticket = document.querySelector(".case__proof.ticket");
  const repro = ticket && [...ticket.querySelectorAll("dt")].find((dt) => dt.textContent === "Repro");
  const reproDd = repro && repro.nextElementSibling;
  const reproView = reproDd && split(reproDd);
  if (reproView) reproView.textContent = "0 of 5";

  const play = (target) => {
    const r = runs.find((x) => x.trigger === target);
    if (r) {
      const tl = gsap.timeline();
      tl.add(() => r.was.forEach((el) => el.querySelector(".strike").classList.add("is-struck")));
      r.now.forEach((n) => {
        const s = { v: n.from };
        tl.to(s, { v: n.to, duration: 0.4, ease: "power2.out", onUpdate: () => { n.view.textContent = fmt(s.v, n.unit); },
          onComplete: () => { n.el.textContent = n.final; } }, 0.2);
      });
    }
    if (target === ticket && reproDd) {
      const s = { v: 0 };
      gsap.to(s, { v: 5, duration: 0.4, ease: "steps(5)", onUpdate: () => { reproView.textContent = `${Math.round(s.v)} of 5`; },
        onComplete: () => { reproDd.textContent = "5 of 5"; } });
    }
  };

  const watcher = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      watcher.unobserve(target);
      play(target);
    });
  }, { threshold: 0.6 });
  runs.forEach((r) => watcher.observe(r.trigger));
  if (ticket) watcher.observe(ticket);
})();
