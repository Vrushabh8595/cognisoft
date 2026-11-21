// CogniSoft LLC — site interactions
(() => {
  const HR_EMAIL = "hr@cognisoftllc.com";
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/" + HR_EMAIL;

  const yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();

  // Header shadow + scroll progress
  const header = document.querySelector(".header");
  const progress = document.querySelector(".progress");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); menuBtn.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false);
  }));

  // Active nav link
  const links = [...nav.querySelectorAll("a[href^='#']:not(.btn)")]; // page links use aria-current instead
  const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => navObs.observe(s));

  // Reveal on scroll (staggered within groups)
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const siblings = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(siblings.indexOf(el), 6) * 80 + "ms";
      el.classList.add("visible");
      revealObs.unobserve(el);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  // Rotating hero word
  const words = ["top IT talent", "skilled developers", "data experts", "great careers"];
  const rot = document.querySelector(".rot-word");
  let wi = 0;
  if (rot) setInterval(() => {
    rot.classList.add("out");
    setTimeout(() => {
      wi = (wi + 1) % words.length;
      rot.textContent = words[wi];
      rot.classList.remove("out"); rot.classList.add("in");
      requestAnimationFrame(() => requestAnimationFrame(() => rot.classList.remove("in")));
    }, 400);
  }, 2800);

  // Roadmap: draw path + reveal steps
  const roadmap = document.getElementById("roadmap");
  const path = document.getElementById("roadPath");
  if (roadmap) {
  if (path) {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.transition = "stroke-dashoffset 2.2s ease";
    path.style.stroke = "#93c5fd";
  }
  new IntersectionObserver((entries, o) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      if (path) path.style.strokeDashoffset = 0;
      roadmap.querySelectorAll(".steps li").forEach((li, i) => setTimeout(() => li.classList.add("on"), 150 + i * 200));
      o.disconnect();
    });
  }, { threshold: 0.3 }).observe(roadmap);
  }

  // Counters
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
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
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(el => countObs.observe(el));

  // Tabs
  const tabs = [...document.querySelectorAll(".tab")];
  const ink = document.querySelector(".tab-ink");
  if (ink) {
  const setInk = t => { ink.style.left = t.offsetLeft + "px"; ink.style.width = t.offsetWidth + "px"; };
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => { x.classList.toggle("active", x === t); x.setAttribute("aria-selected", x === t); });
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + t.dataset.tab));
    setInk(t);
  }));
  const placeInk = () => setInk(document.querySelector(".tab.active"));
  addEventListener("resize", placeInk);
  document.fonts ? document.fonts.ready.then(placeInk) : placeInk();
  placeInk();
  if (location.hash === "#marketing") { const g = tabs.find(t => t.dataset.tab === "grow"); if (g) g.click(); }
  }

  // Tilt on pillars
  if (matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".tilt").forEach(card => {
      card.addEventListener("mousemove", ev => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  // Reviews slider
  const slider = document.getElementById("slider");
  if (slider) {
  const track = slider.querySelector(".slides");
  const count = track.children.length;
  const dotsBox = slider.querySelector(".dots");
  let idx = 0, timer;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Review " + (i + 1));
    b.addEventListener("click", () => go(i));
    dotsBox.appendChild(b);
  }
  const go = i => {
    idx = (i + count) % count;
    track.style.transform = `translateX(-${idx * 100}%)`;
    [...dotsBox.children].forEach((d, j) => d.classList.toggle("on", j === idx));
    clearInterval(timer); timer = setInterval(() => go(idx + 1), 6000);
  };
  slider.querySelectorAll(".sbtn").forEach(b => b.addEventListener("click", () => go(idx + +b.dataset.dir)));
  go(0);
  }

  // Preselect interest from CTA buttons
  const interest = document.getElementById("interest");
  document.querySelectorAll("[data-interest]").forEach(a => a.addEventListener("click", () => {
    if (interest) interest.value = a.dataset.interest;
  }));

  // Contact form -> email to hr@cognisoftllc.com
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const btn = document.getElementById("submitBtn");
  if (form) {
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    status.className = "form-status"; status.textContent = "";
    let ok = true;
    form.querySelectorAll("[required]").forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { status.className = "form-status err"; status.textContent = "Please fill in the required fields."; return; }
    if (form._honey.value) return;

    const data = Object.fromEntries(new FormData(form));
    delete data._honey;
    const payload = {
      ...data,
      _subject: `New website enquiry: ${data.interest} — ${data.name}`,
      _replyto: data.email,
      _template: "table",
      _captcha: "false"
    };
    btn.classList.add("loading"); btn.querySelector("span").textContent = "Sending";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error(json.message || "Send failed");
      form.reset();
      status.className = "form-status ok";
      status.textContent = "Thanks! Your message has been sent — we'll be in touch shortly.";
    } catch (err) {
      status.className = "form-status err";
      status.innerHTML = `Sorry, something went wrong. Please email us directly at <a href="mailto:${HR_EMAIL}"><b>${HR_EMAIL}</b></a>.`;
    } finally {
      btn.classList.remove("loading"); btn.querySelector("span").textContent = "Send message";
    }
  });
  form.querySelectorAll("input,select,textarea").forEach(f => f.addEventListener("input", () => f.classList.remove("invalid")));
  }

  // Blog: category filter + search
  const grid = document.getElementById("postGrid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".post-card")];
    const chipsF = [...document.querySelectorAll(".chip-f")];
    const search = document.getElementById("blogSearch");
    const none = document.getElementById("noResults");
    let cat = "all";
    const apply = () => {
      const q = (search.value || "").trim().toLowerCase();
      let shown = 0;
      cards.forEach(c => {
        const ok = (cat === "all" || c.dataset.cat === cat) && (!q || c.dataset.text.includes(q));
        c.classList.toggle("hide", !ok);
        if (ok) { shown++; c.classList.add("visible"); }
      });
      none.hidden = shown > 0;
    };
    chipsF.forEach(ch => ch.addEventListener("click", () => {
      chipsF.forEach(x => x.classList.toggle("active", x === ch));
      cat = ch.dataset.filter; apply();
    }));
    search.addEventListener("input", apply);
  }

  // Post: copy link + active TOC item
  document.querySelectorAll(".copy-link").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.url); b.textContent = "Copied!"; }
    catch { b.textContent = b.dataset.url; }
    setTimeout(() => { b.textContent = "Copy link"; }, 2000);
  }));
  const tocLinks = [...document.querySelectorAll(".toc a")];
  if (tocLinks.length) {
    const tocObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) tocLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    tocLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) tocObs.observe(s); });
  }
})();
