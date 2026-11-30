{
  const D = window.PRG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const photosOf = (p) => [...new Set([p.image, ...(p.gallery || []), p.before, p.after].filter(Boolean))];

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
    const box = img.closest(".ph"); if (!box) return;
    const fail = () => box.classList.add("missing");
    if (img.complete && img.naturalWidth === 0 && img.src) fail();
    img.addEventListener("error", fail, { once: true });
  };

  /* projects */
  const media = (p) => {
    if (p.before && p.after) return `
      <div class="ba" style="--p:50%">
        <img src="${esc(p.before)}" alt="${esc(p.title)}, before" loading="lazy">
        <img class="after" src="${esc(p.after)}" alt="${esc(p.title)}, after" loading="lazy">
        <span class="ba-tag l">Before</span><span class="ba-tag r">After</span>
        <div class="handle"></div>
        <input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
      </div>`;
    const n = photosOf(p).length;
    return `<button class="ph" type="button" data-lb="${esc(p.id)}" data-title="${esc(p.title)}" aria-label="View ${n} photo${n > 1 ? "s" : ""} of ${esc(p.title)}">
        <img src="${esc(p.image)}" alt="${esc(p.title)}, ${esc(p.location)}" loading="lazy" width="900" height="650">
        ${n > 1 ? `<span class="count">${n} photos</span>` : ""}
      </button>`;
  };
  const card = (p) => `
    <article class="card rv" data-cat="${esc(p.category)}">
      ${media(p)}
      <div class="meta"><div><span class="tag">${esc(p.category)}</span><h3>${esc(p.title)}</h3></div><span class="loc">${esc(p.date || p.location)}</span></div>
      <p>${esc(p.description)}</p>
    </article>`;
  const featured = $("#featured");
  if (featured) featured.innerHTML = D.projects.filter((p) => p.featured).slice(0, 4).map(card).join("");
  const all = $("#all-projects");
  if (all) all.innerHTML = D.projects.map(card).join("");

  /* project filters, built from the categories in use */
  const filters = $("#filters");
  if (filters) {
    const cats = ["All", ...new Set(D.projects.map((p) => p.category))];
    filters.innerHTML = cats.map((c, i) => `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
  }
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const cat = chip.dataset.cat;
    $$("#all-projects .card").forEach((c) => c.classList.toggle("hide", cat !== "All" && c.dataset.cat !== cat));
  }));

  /* hero photos */
  const heroSrc = D.projects.filter((p) => p.featured && p.image);
  $$("[data-hero]").forEach((el, i) => {
    const p = heroSrc[i]; if (!p) return;
    el.dataset.title = p.title; el.dataset.lb = p.id;
    el.innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.title)} by Premiere Remodeling Group" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
  });

  /* photo strip (home page) */
  const strip = $("#strip");
  if (strip) {
    const items = D.projects.flatMap((p) => photosOf(p).filter((s) => s !== p.before).map((src) => ({ src, p })));
    const row = items.map(({ src, p }) => `<button class="strip-item ph" type="button" data-lb="${esc(p.id)}" data-src="${esc(src)}" data-title="${esc(p.title)}" aria-label="View ${esc(p.title)}"><img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy"></button>`).join("");
    strip.innerHTML = `<div class="strip-track">${row}${row.replace(/aria-label="/g, 'tabindex="-1" aria-hidden="true" aria-label="')}</div>`;
  }
  $$(".ph img").forEach(guard);

  /* reviews: platform cards, highlights and summary */
  const stars = (r) => `<span class="stars" style="--r:${Number(r) || 0}" role="img" aria-label="${r} out of 5 stars"></span>`;
  const rev = $("#reviews-grid");
  if (rev) {
    const list = D.reviews.filter((r) => r.url || r.rating >= 4);
    rev.innerHTML = list.map((r) => {
      const body = `<div><b>${esc(r.name)}</b>${r.rating ? `<div class="rate"><strong>${Number(r.rating).toFixed(1)}</strong>${stars(r.rating)}</div><span>${r.count} review${r.count === 1 ? "" : "s"} · ${esc(r.note)}</span>` : `<br><span>${esc(r.note)}</span>`}</div>`;
      return r.url
        ? `<a class="rev rv" href="${esc(r.url)}" target="_blank" rel="noopener">${body}<span class="link">Read on ${esc(r.name.split(" /")[0])} →</span></a>`
        : `<div class="rev rv">${body}<span class="small muted">Verified in Home Depot Pro Xtra</span></div>`;
    }).join("");
  }
  const hl = $("#highlights");
  if (hl) {
    const good = D.highlights.filter((q) => (q.rating || 0) >= 4);
    const lim = Number(hl.dataset.limit) || good.length;
    hl.innerHTML = good.slice(0, lim).map((q) => `<figure class="quote rv">
      ${stars(q.rating)}<blockquote>“${esc(q.quote)}”</blockquote>
      <figcaption><b>${esc(q.name)}</b> · ${esc(q.project)}<br>${q.url ? `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.source)}</a>` : esc(q.source)}</figcaption></figure>`).join("");
  }
  const sum = $("#rev-summary");
  if (sum) {
    const rated = D.reviews.filter((r) => r.rating >= 4);
    const parts = rated.map((r) => `${Number(r.rating).toFixed(1)} on ${r.name.split(" /")[0].replace(" Pro Referral", "")}`);
    sum.textContent = `Rated ${parts.slice(0, -1).join(", ")} and ${parts.slice(-1)}, plus a BBB A+ rating and Home Depot Pro Referral Top Pro status.`;
  }

  /* lightbox: shows every photo of the project that was tapped */
  const lb = $(".lb");
  if (lb) {
    const track = $(".lb-track", lb);
    let items = [], proj = null;
    const open = (id, src) => {
      proj = D.projects.find((p) => p.id === id); if (!proj) return;
      items = photosOf(proj);
      track.innerHTML = items.map((s, i) => `<div class="lb-slide"><img src="${esc(s)}" alt="${esc(proj.title)}, photo ${i + 1}"></div>`).join("");
      lb.classList.add("open"); document.body.style.overflow = "hidden";
      const i = Math.max(0, items.indexOf(src));
      requestAnimationFrame(() => { track.scrollLeft = track.clientWidth * i; label(); });
      $(".x", lb).focus();
    };
    const idx = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    const label = () => {
      if (!proj) return;
      $("h3", lb).textContent = proj.title;
      $(".lb-desc", lb).textContent = `${items.length > 1 ? `${idx() + 1} / ${items.length} · ` : ""}${proj.category} · ${proj.location} — ${proj.description}`;
    };
    const go = (d) => track.scrollTo({ left: track.clientWidth * Math.min(items.length - 1, Math.max(0, idx() + d)), behavior: reduce ? "auto" : "smooth" });
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    track.addEventListener("scroll", () => requestAnimationFrame(label), { passive: true });
    $("[data-prev]", lb).addEventListener("click", () => go(-1));
    $("[data-next]", lb).addEventListener("click", () => go(1));
    $(".x", lb).addEventListener("click", close);
    addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
    document.addEventListener("click", (e) => { const t = e.target.closest("[data-lb]"); if (t) { e.preventDefault(); open(t.dataset.lb, t.dataset.src); } });
  }

  /* before/after sliders */
  document.addEventListener("input", (e) => { if (e.target.matches(".ba input")) e.target.parentElement.style.setProperty("--p", e.target.value + "%"); });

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

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
