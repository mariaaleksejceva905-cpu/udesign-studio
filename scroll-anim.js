(() => {
  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero heading on initial load (matches kiska.com .scroll-animation)
  const heroTargets = document.querySelectorAll(".hero__title");
  heroTargets.forEach((el) => el.classList.add("hero-heading-anim"));

  // Scroll-triggered headings (matches kiska.com .js-scroll-animation, offset: 90%, fires once)
  const selector = [
    ".intro-section__text",
    ".process-banner__title",
    ".services__eyebrow",
    ".services__title",
    ".studio-showcase__title",
    ".process-desc__text",
    ".follow-section__title",
    ".about-h2",
    ".about-svc-card__title",
    ".about-step__title",
    ".about-clients__eyebrow",
  ].join(", ");

  const targets = Array.from(document.querySelectorAll(selector));
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("js-scroll-anim"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("js-scroll-anim--active"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("js-scroll-anim--active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  targets.forEach((el) => observer.observe(el));
})();
