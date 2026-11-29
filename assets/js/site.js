{
  const D = window.PRG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* header condenses on scroll */
  const hdr = $(".hdr");
  const onScroll = () => hdr && hdr.classList.toggle("small", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* mobile drawer */
  const drawer = $(".drawer");
  $$("[data-open-menu]").forEach((b) => b.addEventListener("click", () => { drawer.classList.add("open"); document.body.style.overflow = "hidden"; $(".x", drawer).focus(); }));
  const closeDrawer = () => { drawer.classList.remove("open"); document.body.style.overflow = ""; };
  $$("[data-close-menu], .drawer nav a").forEach((b) => b.addEventListener("click", closeDrawer));

  /* image fallback (keeps layout if a photo cannot load) */
  const guard = (img) => {
    const box = img.closest(".ph");
    if (!box) return;
    const fail = () => box.classList.add("missing");
    if (img.complete && img.naturalWidth === 0 && img.src) fail();
    img.addEventListener("error", fail, { once: true });
  };

  /* projects */
  const card = (p) => `
    <article class="card rv" data-cat="${esc(p.category)}">
      <button class="ph" type="button" data-lb="${esc(p.id)}" data-title="${esc(p.title)}" aria-label="View ${esc(p.title)}">
        <img src="${esc(p.image)}" alt="${esc(p.title)}, ${esc(p.location)}" loading="lazy" width="900" height="650">
      </button>
      <div class="meta"><div><span class="tag">${esc(p.category)}</span><h3>${esc(p.title)}</h3></div><span class="loc">${esc(p.location)}</span></div>
      <p>${esc(p.description)}</p>
    </article>`;
  const featured = $("#featured");
  if (featured) featured.innerHTML = D.projects.filter((p) => p.featured).slice(0, 4).map(card).join("");
  const all = $("#all-projects");
  if (all) all.innerHTML = D.projects.map(card).join("");

  /* hero photos */
  const heroPh = $$("[data-hero]");
  const heroSrc = D.projects.filter((p) => p.featured && p.image);
  heroPh.forEach((el, i) => {
    const p = heroSrc[i]; if (!p) return;
    el.dataset.title = p.title; el.dataset.lb = p.id;
    el.innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.title)} by Premiere Remodeling Group" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
  });
  $$(".ph img").forEach(guard);

  /* filters */
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const cat = chip.dataset.cat;
    $$("#all-projects .card").forEach((c) => c.classList.toggle("hide", cat !== "All" && c.dataset.cat !== cat));
  }));

  /* reviews */
  const rev = $("#reviews-grid");
  if (rev) {
    const list = D.reviews.filter((r) => r.url);
    if (!list.length) $("#reviews").hidden = true;
    rev.innerHTML = list.map((r) => `<a class="rev rv" href="${esc(r.url)}" target="_blank" rel="noopener"><div><b>${esc(r.name)}</b><br><span>${esc(r.note)}</span></div><span class="link">Read our reviews →</span></a>`).join("");
  }

  /* lightbox */
  const lb = $(".lb");
  if (lb) {
    const track = $(".lb-track", lb);
    let items = [];
    const open = (id) => {
      items = D.projects.filter((p) => p.image);
      track.innerHTML = items.map((p) => `<div class="lb-slide"><img src="${esc(p.image)}" alt="${esc(p.title)}"></div>`).join("");
      lb.classList.add("open"); document.body.style.overflow = "hidden";
      const i = Math.max(0, items.findIndex((p) => p.id === id));
      requestAnimationFrame(() => { track.scrollLeft = track.clientWidth * i; label(); });
      $(".x", lb).focus();
    };
    const idx = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    const label = () => { const p = items[idx()]; if (!p) return; $("h3", lb).textContent = p.title; $(".lb-desc", lb).textContent = `${p.category} · ${p.location} — ${p.description}`; };
    const go = (d) => track.scrollTo({ left: track.clientWidth * Math.min(items.length - 1, Math.max(0, idx() + d)), behavior: reduce ? "auto" : "smooth" });
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    track.addEventListener("scroll", () => requestAnimationFrame(label), { passive: true });
    $("[data-prev]", lb).addEventListener("click", () => go(-1));
    $("[data-next]", lb).addEventListener("click", () => go(1));
    $(".x", lb).addEventListener("click", close);
    addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
    document.addEventListener("click", (e) => { const t = e.target.closest("[data-lb]"); if (t) { e.preventDefault(); open(t.dataset.lb); } });
  }

  /* before/after sliders */
  $$(".ba input").forEach((r) => r.addEventListener("input", () => r.parentElement.style.setProperty("--p", r.value + "%")));

  /* reveal + counters */
  const count = (el) => {
    const end = Number(el.dataset.count); if (!end || reduce) { el.textContent = el.dataset.count; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.dataset.count) count(en.target);
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  $$(".rv, [data-count]").forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  /* footer year */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
