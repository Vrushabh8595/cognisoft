// Scroll-driven animations for the server-rendered markup. Called on every route change; returns a cleanup.
export function initEffects(root = document) {
  const cleanups = [];
  const io = (cb, opts) => { const o = new IntersectionObserver(cb, opts); cleanups.push(() => o.disconnect()); return o; };

  // Reveal on scroll (staggered within a parent)
  const revealObs = io(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 80 + "ms";
      el.classList.add("visible");
      revealObs.unobserve(el);
    });
  }, { threshold: 0.12 });
  const watch = () => root.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObs.observe(el));
  watch();
  // React may add .reveal elements later (filters, related posts) — keep watching
  const mo = new MutationObserver(watch);
  mo.observe(root.body || root, { childList: true, subtree: true });
  cleanups.push(() => mo.disconnect());

  // Roadmap path + steps
  const roadmap = root.getElementById?.("roadmap");
  const path = root.getElementById?.("roadPath");
  if (roadmap) {
    if (path) {
      const len = path.getTotalLength();
      Object.assign(path.style, { strokeDasharray: len, strokeDashoffset: len, transition: "stroke-dashoffset 2.2s ease", stroke: "#93c5fd" });
    }
    io((entries, o) => entries.forEach(e => {
      if (!e.isIntersecting) return;
      if (path) path.style.strokeDashoffset = 0;
      roadmap.querySelectorAll(".steps li").forEach((li, i) => setTimeout(() => li.classList.add("on"), 150 + i * 200));
      o.disconnect();
    }), { threshold: 0.3 }).observe(roadmap);
  }

  // Counters
  const countObs = io(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  }), { threshold: 0.6 });
  root.querySelectorAll("[data-count]").forEach(el => countObs.observe(el));

  // Tilt on pillar cards
  if (matchMedia("(hover:hover)").matches) {
    root.querySelectorAll(".tilt").forEach(card => {
      const mv = ev => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      };
      const lv = () => { card.style.transform = ""; };
      card.addEventListener("mousemove", mv); card.addEventListener("mouseleave", lv);
      cleanups.push(() => { card.removeEventListener("mousemove", mv); card.removeEventListener("mouseleave", lv); });
    });
  }

  // Active table-of-contents item on posts
  const tocLinks = [...root.querySelectorAll(".toc a")];
  if (tocLinks.length) {
    const tocObs = io(entries => entries.forEach(e => {
      if (e.isIntersecting) tocLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-20% 0px -70% 0px" });
    tocLinks.forEach(a => { const s = root.querySelector(a.getAttribute("href")); if (s) tocObs.observe(s); });
  }

  return () => cleanups.forEach(fn => fn());
}

// Scroll progress bar (global, once)
export function initProgress() {
  const bar = document.querySelector(".progress");
  const on = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", on, { passive: true });
  on();
}
