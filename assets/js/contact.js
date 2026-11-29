{
  const form = document.getElementById("lead");
  if (form) {
    const D = window.PRG;
    const msg = document.getElementById("form-msg");
    const wrap = document.getElementById("form-wrap");
    const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    /* prefill from the estimator (URL params on the live site, session storage as a backup) */
    let pre = {};
    try { const q = new URLSearchParams(location.search); if (q.get("type") || q.get("details")) pre = { type: q.get("type"), details: q.get("details") }; } catch (_) {}
    if (!pre.type) { try { pre = JSON.parse(sessionStorage.getItem("prg-estimate") || "{}"); } catch (_) {} }
    if (pre.type) { const sel = form.project_type; const opt = [...sel.options].find((o) => o.value === pre.type || o.text === pre.type); if (opt) sel.value = opt.value || opt.text; }
    if (pre.details) form.details.value = pre.details + "\n\n";

    const thanks = () => {
      wrap.innerHTML = `<div class="thanks" role="status"><p class="eyebrow">Request received</p><h2 class="h-sec" style="margin-top:18px">Thank you. We’ll be in touch.</h2><p class="lead" style="margin-top:20px">Your project details have been sent to our team. We will reach out within one business day to confirm the next step.</p><p class="small muted" style="margin-top:20px">Need us sooner? Call <a href="${D.company.phoneHref}">${esc(D.company.phone)}</a>.</p><a class="btn ghost" style="margin-top:28px" href="projects.html">Explore our work</a></div>`;
      try { sessionStorage.removeItem("prg-estimate"); } catch (_) {}
    };

    const fallback = (data) => {
      const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
      const href = `mailto:${D.company.email}?subject=${encodeURIComponent("Estimate request — " + (data.name || ""))}&body=${encodeURIComponent(body)}`;
      msg.innerHTML = `We couldn’t send this automatically. <a href="${href}">Tap here to send it by email</a>, or call ${esc(D.company.phone)}.`;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.textContent = "";
      const f = new FormData(form);
      if (f.get("botcheck")) return;
      const data = {
        name: (f.get("name") || "").trim(), phone: (f.get("phone") || "").trim(), email: (f.get("email") || "").trim(),
        address: f.get("address"), project_type: f.get("project_type"), timeline: f.get("timeline"), budget: f.get("budget"),
        preferred_contact: [f.get("preferred_contact"), f.get("spanish")].filter(Boolean).join(" · "), details: f.get("details")
      };
      if (data.name.length < 2) { msg.textContent = "Please enter your full name."; form.name.focus(); return; }
      if (!/^[\d\s()+.-]{7,}$/.test(data.phone)) { msg.textContent = "Please enter a valid phone number."; form.phone.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { msg.textContent = "Please enter a valid email address."; form.email.focus(); return; }
      if (!form.consent.checked) { msg.textContent = "Please check the box so we can contact you."; return; }
      const keys = (D.web3formsKeys || []).filter(Boolean);
      if (!keys.length) { fallback(data); return; }
      const btn = form.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Sending…";
      const send = (key) => fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: `New estimate request — ${data.project_type || "website"}`, from_name: "Premiere Remodeling website", replyto: data.email, ...data }) })
        .then(async (res) => { const out = await res.json().catch(() => ({})); if (!res.ok || out.success === false) throw new Error("send failed"); });
      const results = await Promise.allSettled(keys.map(send));
      if (results.some((r) => r.status === "fulfilled")) thanks();
      else { btn.disabled = false; btn.textContent = "Request my free estimate"; fallback(data); }
    });
  }
}
