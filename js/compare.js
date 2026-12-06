(() => {
  document.querySelectorAll("[data-compare]").forEach((compare) => {
    const range = compare.querySelector(".compare__range");
    const setPos = () => compare.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", setPos);
    setPos();

    // GuardRail has one slider and several attack types; the tabs swap its numbers.
    const tabs = compare.previousElementSibling;
    if (!tabs || !tabs.classList.contains("compare-tabs")) return;

    tabs.addEventListener("click", (event) => {
      const tab = event.target.closest("button");
      if (!tab) return;
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
      compare.querySelector("[data-before]").textContent = tab.dataset.before;
      compare.querySelector("[data-after]").textContent = tab.dataset.after;
      compare.querySelectorAll("[data-label]").forEach((el) => { el.textContent = tab.dataset.label; });
    });
  });
})();
