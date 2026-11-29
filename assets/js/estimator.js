{
  const root = document.getElementById("estimator-app");
  if (root) {
    const R = window.PRG.rates;
    const C = window.PRG.company;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
    const r50 = (n) => Math.round(n / 50) * 50;
    const num = (v) => { const n = parseFloat(String(v).replace(/,/g, "")); return isFinite(n) && n > 0 ? n : 0; };
    const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const MAX = { dim: 200, deck: 3000, rail: 600, fence: 2000, lvp: 10000 };

    const fresh = () => ({
      deck: { mode: "dims", L: 16, W: 20, sq: 320, rail: 36 },
      fence: { lf: 150, mat: "vinyl", gates: 1 },
      lvp: { mode: "rooms", rooms: [{ L: 12, W: 14 }, { L: 10, W: 12 }], sq: 288 }
    });
    let S = fresh();
    let tab = "deck";
    let shown = { lo: 0, hi: 0 };

    const panel = root.querySelector(".panel");
    const sheet = document.getElementById("sheet");
    const tabs = [...root.querySelectorAll(".tab")];

    const field = (id, label, val, unit, extra = "") =>
      `<div class="fld"><label for="${id}">${label}</label><div class="unit"><input id="${id}" type="number" inputmode="decimal" min="0" step="any" value="${val || ""}" ${extra}><em>${unit}</em></div></div>`;
    const dims = (pre, L, W) =>
      `<div class="row2"><div class="unit"><input id="${pre}L" type="number" inputmode="decimal" min="0" step="any" value="${L || ""}" aria-label="Length in feet" placeholder="Length"><em>ft</em></div><span class="times">×</span><div class="unit"><input id="${pre}W" type="number" inputmode="decimal" min="0" step="any" value="${W || ""}" aria-label="Width in feet" placeholder="Width"><em>ft</em></div></div>`;
    const seg = (name, a, b, cur) =>
      `<div class="seg" role="group"><button type="button" data-seg="${name}" data-v="${a[0]}" aria-pressed="${cur === a[0]}">${a[1]}</button><button type="button" data-seg="${name}" data-v="${b[0]}" aria-pressed="${cur === b[0]}">${b[1]}</button></div>`;

    const forms = {
      deck: () => {
        const d = S.deck;
        return `<div class="fld"><span class="lbl">Measure by</span>${seg("deckmode", ["dims", "Length × width"], ["sq", "Total sq ft"], d.mode)}</div>
          ${d.mode === "dims" ? `<div class="fld"><span class="lbl">Deck size</span>${dims("d", d.L, d.W)}</div>` : field("dSq", "Deck area", d.sq, "sq ft")}
          ${field("dRail", "Railing (optional)", d.rail, "lin ft")}
          <p class="hint" style="margin-top:8px">Add up the open sides that need railing. Skip it for a ground-level deck.</p>
          <p class="rate-note">Average market pricing: composite deck $${R.deck.perSqFt[0]}–$${R.deck.perSqFt[1]} per sq ft installed; composite railing $${R.deck.railing[0]}–$${R.deck.railing[1]} per linear ft.</p>`;
      },
      fence: () => {
        const f = S.fence;
        return `${field("fLf", "Total fence length", f.lf, "lin ft")}
          <p class="hint" style="margin-top:8px">Not sure? Add up each side of the area you want fenced.</p>
          <div class="fld"><span class="lbl">Material</span>${seg("fmat", ["vinyl", "Vinyl privacy"], ["wood", "Wood privacy"], f.mat)}</div>
          <div class="fld"><span class="lbl">Walk gates</span><div class="stepper"><button type="button" data-gate="-1" aria-label="Fewer gates">−</button><output id="fGates">${f.gates}</output><button type="button" data-gate="1" aria-label="More gates">+</button></div></div>
          <p class="rate-note">Average market pricing, 6 ft privacy: vinyl $${R.fence.vinyl.perFt[0]}–$${R.fence.vinyl.perFt[1]} and wood $${R.fence.wood.perFt[0]}–$${R.fence.wood.perFt[1]} per linear ft installed; walk gates $${R.fence.gate[0].toLocaleString()}–$${R.fence.gate[1].toLocaleString()} each.</p>`;
      },
      lvp: () => {
        const l = S.lvp;
        return `<div class="fld"><span class="lbl">Measure by</span>${seg("lvpmode", ["rooms", "Room sizes"], ["sq", "Total sq ft"], l.mode)}</div>
          ${l.mode === "rooms"
            ? `<div class="fld"><span class="lbl">Rooms (length × width)</span>${l.rooms.map((rm, i) => `<div class="room"><div class="unit"><input data-room="${i}" data-k="L" type="number" inputmode="decimal" min="0" step="any" value="${rm.L || ""}" aria-label="Room ${i + 1} length" placeholder="Length"><em>ft</em></div><span class="times">×</span><div class="unit"><input data-room="${i}" data-k="W" type="number" inputmode="decimal" min="0" step="any" value="${rm.W || ""}" aria-label="Room ${i + 1} width" placeholder="Width"><em>ft</em></div><button type="button" class="rm" data-rm="${i}" aria-label="Remove room ${i + 1}">×</button></div>`).join("")}<button type="button" class="add" data-addroom>+ Add another room</button></div>`
            : field("lSq", "Floor area", l.sq, "sq ft")}
          <p class="rate-note">Average market pricing: LVP flooring $${R.lvp.perSqFt[0]}–$${R.lvp.perSqFt[1]} per sq ft installed.</p>`;
      }
    };

    const compute = () => {
      const lines = []; let size = ""; let warn = "";
      const cap = (v, m) => { if (v > m) { warn = "That looks larger than a typical home project. Call us for a custom quote."; return m; } return v; };
      if (tab === "deck") {
        const d = S.deck;
        const area = cap(d.mode === "dims" ? Math.min(num(d.L), MAX.dim) * Math.min(num(d.W), MAX.dim) : num(d.sq), MAX.deck);
        const rail = cap(num(d.rail), MAX.rail);
        if (area) { lines.push({ item: "Composite decking, installed", q: area, u: "sq ft", r: R.deck.perSqFt }); size = d.mode === "dims" ? `${num(d.L)} × ${num(d.W)} ft · ${Math.round(area).toLocaleString()} sq ft` : `${Math.round(area).toLocaleString()} sq ft`; }
        if (area && rail) lines.push({ item: "Composite railing", q: rail, u: "linear ft", r: R.deck.railing });
      } else if (tab === "fence") {
        const f = S.fence, m = R.fence[f.mat];
        const lf = cap(num(f.lf), MAX.fence);
        if (lf) { lines.push({ item: m.label, q: lf, u: "linear ft", r: m.perFt }); size = `${Math.round(lf).toLocaleString()} linear ft${f.gates ? ` · ${f.gates} gate${f.gates > 1 ? "s" : ""}` : ""}`; }
        if (lf && f.gates) lines.push({ item: "Walk gate", q: f.gates, u: f.gates > 1 ? "gates" : "gate", r: R.fence.gate });
      } else {
        const l = S.lvp;
        const area = cap(l.mode === "rooms" ? l.rooms.reduce((a, rm) => a + Math.min(num(rm.L), MAX.dim) * Math.min(num(rm.W), MAX.dim), 0) : num(l.sq), MAX.lvp);
        if (area) { lines.push({ item: "LVP flooring, installed", q: area, u: "sq ft", r: R.lvp.perSqFt }); size = l.mode === "rooms" ? `${l.rooms.filter((rm) => num(rm.L) && num(rm.W)).length} room(s) · ${Math.round(area).toLocaleString()} sq ft` : `${Math.round(area).toLocaleString()} sq ft`; }
      }
      lines.forEach((x) => { x.lo = x.q * x.r[0]; x.hi = x.q * x.r[1]; });
      const lo = r50(lines.reduce((a, x) => a + x.lo, 0)), hi = r50(lines.reduce((a, x) => a + x.hi, 0));
      return { lines, lo, hi, mid: r50((lo + hi) / 2), size, warn };
    };

    const INFO = {
      deck: { name: "Composite deck", inc: ["Composite decking and framing", "Standard installation labor", "Fasteners and hardware", "Jobsite cleanup"], chg: ["Deck height, stairs and footings", "Removing an existing deck", "Slope, soil and access", "Permits and inspections", "Premium boards, lighting, upgrades"] },
      fence: { name: "Fence", inc: ["Posts set in concrete", "Panels, rails and hardware", "Standard installation labor", "Jobsite cleanup"], chg: ["Removing an old fence", "Slopes, roots or rocky soil", "Survey and permits", "Double drive gates", "Premium colors or styles"] },
      lvp: { name: "LVP flooring", inc: ["LVP flooring", "Standard installation labor", "Underlayment where required", "Jobsite cleanup"], chg: ["Removing existing flooring", "Subfloor leveling or repairs", "Stairs, trim and transitions", "Moving furniture and appliances"] }
    };
    const DISC = "<strong>Estimate only.</strong> These figures are based on average market pricing and are provided for general budgeting. They are not a quote, bid or offer. Every Premiere Remodeling project is custom-priced after an in-home walkthrough; your final price depends on site conditions, access, materials, design, permits and other factors. Small projects may be subject to a minimum. Contact us for your fixed, written quote.";
    const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    const animate = (lo, hi) => {
      const el = document.getElementById("shAmt"); if (!el) return;
      const from = { ...shown }; shown = { lo, hi };
      if (reduce || (!from.lo && !from.hi)) { el.innerHTML = `<span>${money(lo)}</span> – <span>${money(hi)}</span>`; return; }
      const t0 = performance.now(), dur = 450;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.innerHTML = `<span>${money(r50(from.lo + (lo - from.lo) * e))}</span> – <span>${money(r50(from.hi + (hi - from.hi) * e))}</span>`; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };

    const renderSheet = () => {
      const c = compute(), info = INFO[tab];
      if (!c.lines.length) { shown = { lo: 0, hi: 0 }; sheet.innerHTML = `${head()}<div class="empty">Enter your measurements to build your estimate sheet.</div><div class="disc">${DISC}</div>`; return; }
      sheet.innerHTML = `${head()}
        <div class="sh-proj"><div><span class="lbl">Project</span><b>${info.name}</b></div><div style="text-align:right"><span class="lbl">Size</span><div>${esc(c.size)}</div></div></div>
        <table class="lines"><thead><tr><th>Item</th><th>Estimated</th></tr></thead><tbody>
          ${c.lines.map((x) => `<tr><td>${esc(x.item)}<small>${Math.round(x.q).toLocaleString()} ${x.u} × $${x.r[0].toLocaleString()}–$${x.r[1].toLocaleString()}</small></td><td>${money(r50(x.lo))} – ${money(r50(x.hi))}</td></tr>`).join("")}
        </tbody></table>
        <div class="total"><span class="lbl">Estimated range</span><div><div class="amt" id="shAmt" aria-live="polite"></div><div class="mid">Midpoint about ${money(c.mid)}</div></div></div>
        ${c.warn ? `<p class="warn">${esc(c.warn)}</p>` : ""}
        <div class="lists"><div><span class="lbl">Typically included</span><ul>${info.inc.map((t) => `<li>${t}</li>`).join("")}</ul></div><div><span class="lbl">Can change the price</span><ul>${info.chg.map((t) => `<li>${t}</li>`).join("")}</ul></div></div>
        <div class="disc">${DISC}</div>
        <div class="sh-actions"><a class="btn" href="contact.html" data-quote>Get my exact quote</a><button class="btn ghost sm" type="button" data-print>Save / print</button><button class="btn ghost sm" type="button" data-copy>Copy</button><button class="btn ghost sm" type="button" data-reset>Start over</button></div>
        <p class="sh-msg" role="status"></p>`;
      animate(c.lo, c.hi);
    };
    const head = () => `<div class="sh-top"><span class="mark"><span class="sq"><i></i><i></i><i></i></span><span><b>PREMIERE</b><small>REMODELING GROUP</small></span></span><div class="sh-id"><strong>Estimate sheet</strong>${today}<br>${C.phone}</div></div>`;

    const summary = () => {
      const c = compute();
      return [`Premiere Remodeling Group — estimate sheet (${today})`, `Project: ${INFO[tab].name}${c.size ? " — " + c.size : ""}`,
        ...c.lines.map((x) => `${x.item}: ${Math.round(x.q).toLocaleString()} ${x.u} → ${money(r50(x.lo))} – ${money(r50(x.hi))}`),
        `Estimated range: ${money(c.lo)} – ${money(c.hi)} (average market pricing; not a quote)`].join("\n");
    };

    const renderPanel = () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tab === tab)));
      panel.innerHTML = forms[tab]();
      panel.setAttribute("aria-labelledby", "tab-" + tab);
      renderSheet();
    };

    tabs.forEach((t) => t.addEventListener("click", () => { tab = t.dataset.tab; shown = { lo: 0, hi: 0 }; renderPanel(); }));
    tabs.forEach((t, i) => t.addEventListener("keydown", (e) => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); }));

    panel.addEventListener("input", (e) => {
      const el = e.target, v = el.value;
      const map = { dL: ["deck", "L"], dW: ["deck", "W"], dSq: ["deck", "sq"], dRail: ["deck", "rail"], fLf: ["fence", "lf"], lSq: ["lvp", "sq"] };
      if (map[el.id]) S[map[el.id][0]][map[el.id][1]] = v;
      if (el.dataset.room) S.lvp.rooms[+el.dataset.room][el.dataset.k] = v;
      renderSheet();
    });
    panel.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.seg === "deckmode") S.deck.mode = b.dataset.v;
      else if (b.dataset.seg === "lvpmode") S.lvp.mode = b.dataset.v;
      else if (b.dataset.seg === "fmat") S.fence.mat = b.dataset.v;
      else if (b.dataset.gate) S.fence.gates = Math.max(0, Math.min(6, S.fence.gates + +b.dataset.gate));
      else if (b.dataset.addroom !== undefined) S.lvp.rooms.push({ L: "", W: "" });
      else if (b.dataset.rm) { S.lvp.rooms.splice(+b.dataset.rm, 1); if (!S.lvp.rooms.length) S.lvp.rooms.push({ L: "", W: "" }); }
      else return;
      const focusNew = b.dataset.addroom !== undefined;
      renderPanel();
      if (focusNew) { const ins = panel.querySelectorAll("[data-room]"); ins[ins.length - 2]?.focus(); }
    });

    sheet.addEventListener("click", async (e) => {
      const msg = sheet.querySelector(".sh-msg");
      if (e.target.closest("[data-quote]")) {
        const type = { deck: "Decks, porches & pergolas", fence: "Fencing", lvp: "Floors, tile & woodwork" }[tab];
        try { sessionStorage.setItem("prg-estimate", JSON.stringify({ type, details: summary() })); } catch (_) {}
        const a = e.target.closest("[data-quote]");
        a.href = `contact.html?type=${encodeURIComponent(type)}&details=${encodeURIComponent(summary())}`;
      }
      if (e.target.closest("[data-print]")) { try { window.print(); } catch (_) { msg.textContent = "Printing isn't available here. Use Copy instead."; } }
      if (e.target.closest("[data-copy]")) { try { await navigator.clipboard.writeText(summary()); msg.textContent = "Estimate copied."; } catch (_) { msg.textContent = "Copy isn't available in this browser."; } }
      if (e.target.closest("[data-reset]")) {
        if (tab === "deck") S.deck = { mode: S.deck.mode, L: "", W: "", sq: "", rail: "" };
        if (tab === "fence") S.fence = { lf: "", mat: S.fence.mat, gates: 0 };
        if (tab === "lvp") S.lvp = { mode: S.lvp.mode, rooms: [{ L: "", W: "" }], sq: "" };
        shown = { lo: 0, hi: 0 }; renderPanel(); panel.querySelector("input")?.focus();
      }
    });

    renderPanel();
  }
}
