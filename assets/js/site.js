(function(){
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const P = PROFILE;
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const dots = s => String(s).split(" · ").join(", ");
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* theme (default light, remembers choice) */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch(e){}
  $("#themeBtn").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch(e){}
  };

  /* profile */
  document.title = `${P.short} — ${P.role}`;
  
  $("#copy").textContent = `© ${new Date().getFullYear()} ${P.company || "SmilesPay Solutions"}${P.rc ? ` · RC ${P.rc}` : ""} · Registered with the Corporate Affairs Commission, Nigeria`;
  if (P.rc){
    $("#uReg").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg>${esc(P.company)} · RC ${esc(P.rc)}`;
    $("#regBadge").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/></svg><span><b>${esc(P.company)}</b>CAC-registered company · RC ${esc(P.rc)}${P.incorporated ? ` · since ${esc(P.incorporated)}` : ""}</span>`;
    $("#faqReg").textContent = `Yes. ${P.company} is a private limited company registered with the Corporate Affairs Commission (CAC) in Nigeria, RC ${P.rc}. You get proper invoices and a written contract with the company.`;
  } else { $("#uReg").remove(); $("#regBadge").remove(); }
  const liOk = P.linkedin && !P.linkedin.includes("YOUR-");
  ["#liLink","#fLi"].forEach(s => liOk ? $(s).href = P.linkedin : $(s).remove());
  ["#ghLink","#fGh"].forEach(s => $(s).href = P.github);
  if (P.cv) { $("#cvLink").href = $("#fCv").href = P.cv; } else { $("#cvLink").remove(); $("#fCv").remove(); }
  const mail = `mailto:${P.email}?subject=${encodeURIComponent("Project enquiry")}`;
  ["#mailLink","#fMail"].forEach(s => $(s).href = mail);
  $("#mailText").textContent = P.email;
  const wa = `https://wa.me/${P.whatsapp}`;
  const hello = encodeURIComponent(`Hi ${P.short.split(" ")[0]}, I saw your portfolio and I'd like to talk about a project.`);
  ["#waLink","#waFloat","#fWa"].forEach(s => $(s).href = `${wa}?text=${hello}`);
  if (P.booking){ $("#bookLink").href = P.booking; $("#bookLink").hidden = false; }

  /* photos */
  const img = new Image(); img.alt = `Portrait of ${P.name}`;
  img.onload = () => {
    const ph = $("#photo"); ph.innerHTML = ""; ph.append(img);
    
  };
  img.src = P.photo;

  /* marquees (content duplicated for a seamless loop) */
  const loop = (el, items) => { const h = items.map(t => `<b>${esc(t)}</b>`).join(""); el.innerHTML = h + h; };
  loop($("#builtFor"), BUILT_FOR);
  loop($("#tech"), TECH);
  if (typeof ECOSYSTEM_IMAGE !== "undefined" && ECOSYSTEM_IMAGE) $("#ebg").style.backgroundImage = `url("${(ECOSYSTEM_IMAGE.includes('unsplash') ? ECOSYSTEM_IMAGE + '?w=1800&q=70&auto=format&fit=crop' : ECOSYSTEM_IMAGE)}")`;

  /* icons */
  const ICON_PATHS = {
    web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6"/>',
    mobile:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    plug:'<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
    flow:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v4a3 3 0 0 0 3 3H14"/>',
    ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    cloud:'<path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.6A3.8 3.8 0 0 1 17.5 18z"/>',
    cube:'<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
    data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    shield:'<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[k]||ICON_PATHS.web}</svg>`;
  const pic = (u, w) => !u ? "" : /images\.unsplash\.com/.test(u) ? `${u}?w=${w}&q=72&auto=format&fit=crop` : u;
  const CAT_ICON = {"AI":"ai","Fintech":"card","E-commerce":"cart","SaaS":"layers","Logistics":"flow","SME Tools":"data","Web":"web"};
  const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 6 6 6-6 6"/></svg>';
  const groups = [...new Set(SERVICES.map(s => s.group))];

  /* mega menu + mobile menu */
  $("#megaCols").innerHTML = groups.map(g => `<div class="mega-col"><h5>${esc(g)}</h5>${
    SERVICES.filter(s => s.group===g).map(s => `<a href="#services" data-svc="${esc(slug(s.title))}" data-g="${esc(g)}">${esc(s.title)}</a>`).join("")}</div>`).join("");
  $("#mobSvc").innerHTML = SERVICES.map(s => `<a href="#services" data-svc="${esc(slug(s.title))}" data-g="${esc(s.group)}">${esc(s.title)}</a>`).join("");
  const dd = $("#dd"), ddBtn = dd.querySelector("button");
  let ddT;
  const openDD = v => { dd.classList.toggle("open", v); ddBtn.setAttribute("aria-expanded", v); };
  dd.addEventListener("mouseenter", () => { clearTimeout(ddT); openDD(true); });
  dd.addEventListener("mouseleave", () => { ddT = setTimeout(() => openDD(false), 160); });
  ddBtn.addEventListener("click", () => openDD(!dd.classList.contains("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") openDD(false); });
  document.addEventListener("click", e => { if (!dd.contains(e.target)) openDD(false); });
  $("#burger").onclick = () => $("#mob").classList.toggle("open");
  $$("#mob a").forEach(a => a.addEventListener("click", () => $("#mob").classList.remove("open")));

  /* service details dialog (opened from focus cards, mega menu, mobile menu) */
  const sdlg = $("#svcDlg");
  function openSvc(id){
    const sv = SERVICES.find(x => slug(x.title) === id); if (!sv) return; openDD(false);
    $("#svcBody").innerHTML = `
      <div class="case-top"><span class="cat">${esc(sv.group)}</span>
        <button class="xbtn" data-close aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <div class="sic">${icon(sv.icon)}</div>${sv.core ? '<span class="core-pill">One of my specialities</span>' : ""}
      <h3>${esc(sv.title)}</h3>
      <p>${esc(sv.desc)}</p>
      <h4>Includes</h4><div class="stg">${(sv.tags||[]).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="case-cta"><span style="color:var(--ink-2)">Fixed quote, clear milestones.</span><a class="btn btn-primary btn-sm" href="#contact" data-close data-pick="${esc(sv.title)}">Start this project</a></div>`;
    sdlg.showModal();
  }
  sdlg.addEventListener("click", e => {
    const p = e.target.closest("[data-pick]"); if (p) $('#brief select[name="type"]').value = p.dataset.pick;
    if (e.target === sdlg || e.target.closest("[data-close]")) sdlg.close(); });
  const PRICE_MAP = {"Online store":"Online stores and marketplaces","Business web app":"Custom web applications","Fintech and payments":"Fintech and banking systems","Support and maintenance":"Rescue, maintenance and support","AI assistant or automation":"AI customer support assistants"};
  document.addEventListener("click", e => { const q = e.target.closest("[data-pick-type]"); if (q && PRICE_MAP[q.dataset.pickType]) $('#brief select[name="type"]').value = PRICE_MAP[q.dataset.pickType]; });
  document.addEventListener("click", e => { const a = e.target.closest("[data-svc]"); if (!a) return; e.preventDefault(); openSvc(a.dataset.svc); });
  if (typeof PRICE_LINE !== "undefined" && PRICE_LINE){
    $("#pline").innerHTML = `<span class="pl-t">${esc(PRICE_LINE)}</span><span class="pl-l"><a href="insights/online-store-cost-nigeria/">What does an online store cost? ${chev}</a><a href="#contact">Get a fixed quote ${chev}</a></span>`;
  } else $("#pline").remove();
  if (typeof PRICING !== "undefined" && PRICING.length){
    $("#prices").innerHTML = PRICING.map(p => `<div class="price"><h3>${esc(p.name)}</h3><p class="from"><small>from</small>${esc(p.from)}</p><p>${esc(p.note)}</p><a class="textbtn" href="#contact" data-pick-type="${esc(p.name)}">Get a quote ${chev}</a></div>`).join("");
  } else $("#pricing").remove();
  if (typeof ANALYTICS !== "undefined"){
    if (ANALYTICS.ga4){ const g = document.createElement("script"); g.async = true; g.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS.ga4)}`; document.head.append(g);
      window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", ANALYTICS.ga4); }
    if (ANALYTICS.cloudflare){ const c = document.createElement("script"); c.defer = true; c.src = "https://static.cloudflareinsights.com/beacon.min.js"; c.dataset.cfBeacon = JSON.stringify({token: ANALYTICS.cloudflare}); document.head.append(c); }
  }
  $("#inds").innerHTML = INDUSTRIES.map(i => `<span>${esc(i)}</span>`).join("");

  /* focus accordion (auto-rotates, pauses on hover) */
  const FOC = typeof FOCUS !== "undefined" ? FOCUS : {};
  let fi = 0, fTimer;
  const DUR = 7000;
  function drawFocus(){
    $("#ftabs").innerHTML = groups.map((g,i) => `<button class="ftab ${i===fi?"on":""}" data-i="${i}" style="--dur:${DUR}ms">
      <div class="t">${esc(g)}${chev}</div><div class="d"><div><p>${esc(FOC[g]||"")}</p></div></div><div class="bar"><i></i></div></button>`).join("");
    const g = groups[fi], list = SERVICES.filter(s => s.group===g);
    const fbg = $("#fbg"); const u = typeof FOCUS_IMAGES !== "undefined" && FOCUS_IMAGES[g];
    fbg.style.backgroundImage = u ? `url("${pic(u,1400)}")` : ""; fbg.classList.remove("swap"); void fbg.offsetWidth; fbg.classList.add("swap");
    $("#fviewIn").innerHTML = `<div class="swap" style="display:flex;flex-direction:column;flex:1"><h3>${esc(g)} · ${list.length} services</h3>
      <p class="big">${esc(FOC[g]||"")}</p>
      <div class="fcards">${list.map(s => `<button class="fcard" data-svc="${esc(slug(s.title))}" data-g="${esc(g)}"><span class="ic">${icon(s.icon)}</span><b>${esc(s.title)}</b><span>${s.core ? '<i class="core">Speciality</i> ' : ""}${esc((s.tags||[]).slice(0,3).join(" · "))}</span></button>`).join("")}</div></div>`;
  }
  const next = () => { fi = (fi + 1) % groups.length; drawFocus(); };
  const startF = () => { if (reduce) return; clearInterval(fTimer); fTimer = setInterval(next, DUR); };
  $("#ftabs").addEventListener("click", e => { const b = e.target.closest(".ftab"); if (!b) return; fi = +b.dataset.i; drawFocus(); startF(); });
  $("#focus").addEventListener("mouseenter", () => clearInterval(fTimer));
  $("#focus").addEventListener("mouseleave", startF);
  drawFocus(); startF();
  if (typeof FOCUS_IMAGES !== "undefined") Object.values(FOCUS_IMAGES).forEach(u => { const i = new Image(); i.src = pic(u,1400); });

  /* work list */
  const cats = ["All", ...new Set(PROJECTS.map(p => p.category))].sort((a,b) => (a==="All"?0:a==="E-commerce"?1:2) - (b==="All"?0:b==="E-commerce"?1:2));
  let active = "All";
  const lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  let showAll = false;
  function drawWork(){
    $("#tabs").innerHTML = cats.map(c => `<button role="tab" aria-selected="${c===active}" class="${c===active?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    const full = PROJECTS.filter(p => active==="All" || p.category===active).sort((a,b) => (b.url?1:0)-(a.url?1:0));
    const list = showAll ? full : full.slice(0,4);
    const mb = $("#moreWork"); mb.hidden = full.length <= 4; mb.textContent = showAll ? "Show fewer projects" : `Show all ${full.length} projects`;
    $("#rows").innerHTML = list.length ? list.map(p => `
      <article class="row">
        <div class="thumb ${p.image ? "" : "tile t-" + slug(p.category)}">${p.image ? `<img src="${esc(pic(p.image,480))}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : `<span class="t-ic">${icon(CAT_ICON[p.category] || "web")}</span>`}<span>${esc(p.category)}</span></div>
        <div><h3>${esc(p.title)}</h3><p class="scope">${esc(dots(p.scope))}</p></div>
        <div><p class="res">${esc(p.outcome)}</p><p class="stack">${(p.stack||[]).map(esc).join(", ")}</p></div>
        <div class="act">
          ${p.url ? `<a class="btn btn-primary btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener">${p.tag === "Live demo" ? "Try the live demo" : "Visit live site"}</a>` : `<span class="lock">${lock}Private client work</span>`}
          ${CASES[p.title] ? `<button class="textbtn" data-case="${esc(p.title)}">Read the case study ${chev}</button>` : ""}
        </div>
      </article>`).join("") : `<p class="empty">No projects in this category yet.</p>`;
  }
  $("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; active = b.dataset.c; drawWork(); });
  $("#moreWork").onclick = () => { showAll = !showAll; drawWork(); if (!showAll) $("#work").scrollIntoView({behavior: reduce ? "auto" : "smooth"}); };
  drawWork();

  /* case study dialog */
  const dlg = $("#caseDlg");
  function openCase(title){
    const c = CASES[title], pr = PROJECTS.find(x => x.title === title); if (!c || !pr) return;
    $("#caseBody").innerHTML = `
      <div class="case-top"><span class="cat">Case study · ${esc(pr.category)}</span>
        <button class="xbtn" data-close aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <h3 id="caseTitle">${esc(pr.title)}</h3>
      <p class="meta">${esc(dots(c.client))}. ${esc(c.role)}.</p>
      <h4>The problem</h4><p>${esc(c.problem)}</p>
      <h4>What I did</h4><ul>${c.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
      <h4>The result</h4><p class="result">${esc(c.result)}</p>
      <h4>Built with</h4><p>${(pr.stack||[]).map(esc).join(", ")}</p>
      <div class="case-cta"><span style="color:var(--ink-2)">Need something like this?</span><a class="btn btn-primary btn-sm" href="#contact" data-close>Start a project</a></div>`;
    dlg.showModal();
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-case]"); if (b) openCase(b.dataset.case); });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  /* success stories: network dome + rotating case card */
  (function(){
    const svg = $("#net"), W = 1000, H = 500, cx = 500, cy = 470, pts = [];
    const rings = [[120,7],[220,11],[320,15],[420,19]];
    rings.forEach(([r,n],ri) => { for (let i=0;i<n;i++){ const a = Math.PI*(0.04 + 0.92*i/(n-1)); pts.push({x:cx - r*Math.cos(a), y:cy - r*Math.sin(a)*0.95, ri, i, n}); } });
    let lines = "";
    pts.forEach((p,k) => {
      const nb = pts.filter(q => q !== p && Math.hypot(q.x-p.x,q.y-p.y) < 125);
      nb.forEach(q => { if (pts.indexOf(q) > k) lines += `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>`; });
    });
    const arcs = rings.map(([r]) => `<path d="M${cx-r-40} ${cy} A${r+40} ${(r+40)*.95} 0 0 1 ${cx+r+40} ${cy}" fill="none" stroke-dasharray="14 12" stroke-width="5" opacity=".18"/>`).join("");
    svg.innerHTML = `<g stroke="currentColor" opacity=".35" stroke-width="1">${arcs}${lines}</g>
      <g fill="currentColor" opacity=".45">${pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${3+p.ri}"/>`).join("")}</g>`;
    const person = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
    const picks = [[1,1],[2,3],[1,4],[3,2],[2,7],[3,8],[3,12],[2,9]];
    const names = BUILT_FOR.slice(0,5);
    $("#nodes").innerHTML = picks.map(([ri,i],k) => { const p = pts.find(q => q.ri===ri && q.i===i); if (!p) return "";
      const style = `left:${p.x/W*100}%;top:${p.y/H*500/500*100}%`;
      return k < names.length ? `<span class="node" style="${style}">${esc(names[k])}</span>` : `<span class="node av" style="${style}">${person}</span>`; }).join("");
    const cs = Object.keys(CASES).filter(t => PROJECTS.find(p => p.title===t));
    let si = 0, sT;
    function drawStory(){
      const t = cs[si], c = CASES[t];
      $("#story").innerHTML = `<div class="swap" style="animation:fadeup .45s ease both"><div class="who">${esc(t)}</div><div class="co">${esc(dots(c.client))}</div>
        <p>${esc(c.result)}</p>
        <div class="ft"><button class="textbtn" data-case="${esc(t)}">Read the case study ${chev}</button>
        <div class="dots">${cs.map((_,i) => `<button aria-label="Story ${i+1}" class="${i===si?"on":""}" data-s="${i}"></button>`).join("")}</div></div></div>`;
    }
    const startS = () => { if (reduce) return; clearInterval(sT); sT = setInterval(() => { si = (si+1)%cs.length; drawStory(); }, 6500); };
    $("#story").addEventListener("click", e => { const d = e.target.closest("[data-s]"); if (!d) return; si = +d.dataset.s; drawStory(); startS(); });
    $("#storiesBox").addEventListener("mouseenter", () => clearInterval(sT));
    $("#storiesBox").addEventListener("mouseleave", startS);
    if (cs.length){ drawStory(); startS(); } else $("#stories").hidden = true;
  })();

  /* testimonials */
  if (TESTIMONIALS.length){
    $("#testimonials").hidden = false;
    $("#tests").innerHTML = TESTIMONIALS.map(t => `
      <figure><blockquote>“${esc(t.quote)}”</blockquote>
        <figcaption><b>${t.link ? `<a href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : esc(t.name)}</b>
        <small>${esc(t.title)}${t.company ? `, ${esc(t.company)}` : ""}</small></figcaption></figure>`).join("");
  }

  /* experience + certs */
  let xpAll = false;
  const drawXp = () => { $("#xpList").innerHTML = (xpAll ? EXPERIENCE : EXPERIENCE.slice(0,4)).map(x => `<li><div><b>${esc(x.role)}</b><small>${esc(dots(x.org))}</small></div><span>${esc(x.when.replace(" — ","–"))}</span></li>`).join("");
    $("#moreXp").hidden = EXPERIENCE.length <= 4; $("#moreXp").textContent = xpAll ? "Show less" : `Show full history (${EXPERIENCE.length} roles)`; };
  $("#moreXp").onclick = () => { xpAll = !xpAll; drawXp(); }; drawXp();
  const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>';
  const order = ["Microsoft Azure Developer Associate","Microsoft DevOps Engineer Expert (AZ-400)","Certified Scrum Developer (CSD)","Google Data Analytics Professional"];
  const certNames = [...order.filter(n => n in CERT_LINKS), ...Object.keys(CERT_LINKS).filter(n => !order.includes(n))];
  $("#certs").innerHTML = certNames.map(n => { const u = CERT_LINKS[n];
    return `<li>${tick}<span>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n)}</span></li>`; }).join("");

  /* brief form */
  $('#brief select[name="type"]').innerHTML = SERVICES.map(s => `<option>${esc(s.title)}</option>`).join("") + "<option>Something else</option>";
  let via = "wa";
  $("#brief").addEventListener("click", e => { const b = e.target.closest("[data-via]"); if (b) via = b.dataset.via; });
  $("#brief").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const txt = `Hi ${P.short.split(" ")[0]}, I found you on smilespaysolutions.com.\n\nName: ${f.get("name")}\n` +
      (f.get("company") ? `Company: ${f.get("company")}\n` : "") +
      `Need: ${f.get("type")}\nTimeline: ${f.get("when")}\n\n${f.get("msg") || ""}`;
    if (via === "mail") location.href = `mailto:${P.email}?subject=${encodeURIComponent("Project brief: " + f.get("type"))}&body=${encodeURIComponent(txt)}`;
    else window.open(`${wa}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  });

  /* decorative wave lines */
  function waves(svg, n, amp, w, h){
    let d = "";
    for (let i=0;i<n;i++){
      const y = h*0.2 + i*(h*0.6/n), a = amp*(0.6 + i/n);
      d += `<path d="M0 ${y} C ${w*.25} ${y-a}, ${w*.4} ${y+a*1.4}, ${w*.62} ${y+a*.2} S ${w*.9} ${y-a}, ${w} ${y+a*.5}" />`;
    }
    svg.innerHTML = `<g fill="none" stroke="currentColor" stroke-width="1">${d}</g>`;
  }
  $("#heroWaves").style.color = "rgba(255,255,255,.35)";
  waves($("#heroWaves"), 34, 120, 1440, 760);
  waves($("#credWaves"), 30, 140, 1440, 700);

  /* starfield */
  (function(){
    const cv = $("#stars"), ctx = cv.getContext("2d");
    let stars = [];
    function size(){ const r = cv.parentElement.getBoundingClientRect(), d = devicePixelRatio||1;
      cv.width = r.width*d; cv.height = r.height*d; cv.style.width = r.width+"px"; cv.style.height = r.height+"px"; ctx.setTransform(d,0,0,d,0,0);
      stars = Array.from({length: Math.round(r.width*r.height/2600)}, () => ({x:Math.random()*r.width, y:Math.random()*r.height, r:Math.random()*1.3+.2, p:Math.random()*6.28}));
    }
    function draw(t){ const r = cv.getBoundingClientRect(); ctx.clearRect(0,0,r.width,r.height);
      stars.forEach(s => { ctx.globalAlpha = .35 + .65*Math.abs(Math.sin(s.p + t/1400)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,6.29); ctx.fill(); });
      if (!reduce) requestAnimationFrame(draw); }
    size(); addEventListener("resize", size); requestAnimationFrame(draw);
  })();

  /* count-up numbers */
  const countUp = el => { const n = +el.dataset.count, suf = el.textContent.replace(/[0-9,]/g,""); if (reduce) return;
    const t0 = performance.now(), d = 1400;
    const step = t => { const k = Math.min(1,(t-t0)/d), v = Math.round(n*(1-Math.pow(1-k,3)));
      el.textContent = v.toLocaleString() + suf; if (k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); };

  /* scroll reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
    e.target.classList.add("in"); e.target.querySelectorAll("[data-count]").forEach(countUp); io.unobserve(e.target); }), {threshold:.12});
  $$(".rv").forEach(el => io.observe(el));
  $$(".chip [data-count]").forEach(countUp);

  /* header + back to top */
  const hdr = $("#hdr"), top = $("#toTop");
  addEventListener("scroll", () => { hdr.classList.toggle("scrolled", scrollY > 8); top.classList.toggle("show", scrollY > 900); }, {passive:true});
  top.onclick = () => scrollTo({top:0, behavior: reduce ? "auto" : "smooth"});
})();
