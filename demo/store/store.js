(function(){
  const $ = s => document.querySelector(s);
  const N = n => STORE.currency + Math.round(n).toLocaleString("en-NG");
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const store = { get(k, d){ try { return JSON.parse(localStorage.getItem("adire_" + k)) ?? d; } catch(e){ return d; } },
                  set(k, v){ try { localStorage.setItem("adire_" + k, JSON.stringify(v)); } catch(e){} } };
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* generated adire-style artwork, no image files needed */
  function art(p, id){
    const [d, l] = p.pal, u = "p" + id + Math.random().toString(36).slice(2,6); let g = "";
    if (p.pat === "circles") g = `<pattern id="${u}" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="11" fill="none" stroke="${l}" stroke-width="3"/><circle cx="20" cy="20" r="4" fill="${l}"/></pattern>`;
    if (p.pat === "stripes") g = `<pattern id="${u}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="9" height="24" fill="${l}" opacity=".85"/><rect x="14" width="2" height="24" fill="${l}" opacity=".5"/></pattern>`;
    if (p.pat === "rings") g = `<pattern id="${u}" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="24" fill="none" stroke="${l}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="30" cy="30" r="14" fill="none" stroke="${l}" stroke-width="3"/><circle cx="30" cy="30" r="4" fill="${l}"/></pattern>`;
    if (p.pat === "grid") g = `<pattern id="${u}" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 15h30M15 0v30" stroke="${l}" stroke-width="2"/><rect x="11" y="11" width="8" height="8" fill="${l}" transform="rotate(45 15 15)"/></pattern>`;
    if (p.pat === "waves") g = `<pattern id="${u}" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 10 Q10 0 20 10 T40 10" fill="none" stroke="${l}" stroke-width="3"/></pattern>`;
    if (p.pat === "leaves") g = `<pattern id="${u}" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 C34 14 34 30 22 40 C10 30 10 14 22 4Z" fill="none" stroke="${l}" stroke-width="2.5"/><path d="M22 8 V36" stroke="${l}" stroke-width="1.5"/></pattern>`;
    if (p.pat === "dots") g = `<pattern id="${u}" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.5" fill="${l}"/><circle cx="17" cy="17" r="2" fill="${l}" opacity=".7"/></pattern>`;
    if (p.pat === "diamonds") g = `<pattern id="${u}" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 3 L33 18 L18 33 L3 18Z" fill="none" stroke="${l}" stroke-width="3"/><path d="M18 12 L24 18 L18 24 L12 18Z" fill="${l}"/></pattern>`;
    return `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${g}<radialGradient id="${u}v" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs><rect width="300" height="300" fill="${d}"/><rect width="300" height="300" fill="url(#${u})"/><rect width="300" height="300" fill="url(#${u}v)"/></svg>`;
  }
  $("#heroArt").innerHTML = art({pal:["#1e3a8a","#c7d2fe"],pat:"rings"}, "h");

  /* catalogue */
  const cats = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
  let cat = "All", q = "", sort = "pop";
  function drawGrid(){
    $("#cats").innerHTML = cats.map(c => `<button class="${c===cat?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    let list = PRODUCTS.filter(p => (cat==="All" || p.cat===cat) && (!q || (p.name + " " + p.cat + " " + p.desc).toLowerCase().includes(q)));
    if (sort==="lo") list.sort((a,b) => a.price-b.price); if (sort==="hi") list.sort((a,b) => b.price-a.price);
    $("#grid").innerHTML = list.length ? list.map(p => `<article class="card"><div class="img" data-view="${p.id}">${art(p, p.id)}${p.price>=40000?'<span class="badge">Bestseller</span>':""}</div>
      <div class="b"><span class="c">${esc(p.cat)}</span><h3 data-view="${p.id}">${esc(p.name)}</h3><span class="p">${N(p.price)}</span>
      <button class="add" data-add="${p.id}">${p.sizes.length>1?"Choose size":"Add to cart"}</button></div></article>`).join("")
      : `<p class="empty" style="grid-column:1/-1">No products match “${esc(q)}”.</p>`;
  }
  $("#cats").onclick = e => { const b = e.target.closest("[data-c]"); if (b){ cat = b.dataset.c; drawGrid(); } };
  $("#sort").onchange = e => { sort = e.target.value; drawGrid(); };
  $("#q").oninput = e => { q = e.target.value.trim().toLowerCase(); drawGrid(); };
  $("#home").onclick = e => { e.preventDefault(); cat = "All"; q = ""; $("#q").value = ""; drawGrid(); scrollTo({top:0,behavior:"smooth"}); };

  /* cart */
  let cart = store.get("cart", []);
  const save = () => { store.set("cart", cart); drawCart(); };
  const subtotal = () => cart.reduce((s,i) => s + i.qty * PRODUCTS.find(p => p.id===i.id).price, 0);
  function add(id, size, qty=1){
    const k = cart.find(i => i.id===id && i.size===size);
    k ? k.qty += qty : cart.push({id, size, qty}); save(); toast("Added to cart");
  }
  function drawCart(){
    const n = cart.reduce((s,i) => s+i.qty, 0); $("#count").textContent = n; $("#count").dataset.n = n;
    $("#items").innerHTML = cart.length ? cart.map((i,k) => { const p = PRODUCTS.find(x => x.id===i.id);
      return `<div class="it"><div class="th">${art(p, "c"+k)}</div><div><h4>${esc(p.name)}</h4><small>${i.size ? "Size " + esc(i.size) + " · " : ""}${N(p.price)}</small><br>
        <span class="qty"><button data-dec="${k}" aria-label="Fewer">−</button><span>${i.qty}</span><button data-inc="${k}" aria-label="More">+</button></span></div>
        <div style="text-align:right"><b>${N(p.price*i.qty)}</b><br><button class="rm" data-rm="${k}">Remove</button></div></div>`; }).join("")
      : `<p class="empty">Your cart is empty.<br><br><button class="btn btn-l" data-close>Keep shopping</button></p>`;
    $("#sub").textContent = N(subtotal()); $("#toCheckout").disabled = !cart.length; $("#toCheckout").style.opacity = cart.length ? 1 : .5;
  }
  $("#items").onclick = e => { const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.inc) cart[+t.dataset.inc].qty++;
    else if (t.dataset.dec){ const k = +t.dataset.dec; if (--cart[k].qty < 1) cart.splice(k,1); }
    else if (t.dataset.rm) cart.splice(+t.dataset.rm,1); else return; save(); };

  /* overlays */
  const open = el => { $("#scrim").classList.add("on"); el.classList.add("on"); document.body.style.overflow = "hidden"; };
  const closeAll = () => { ["#scrim","#drawer","#modal"].forEach(s => $(s).classList.remove("on")); document.body.style.overflow = ""; };
  $("#cartBtn").onclick = () => open($("#drawer"));
  document.addEventListener("click", e => { if (e.target.closest("[data-close]") || e.target.id==="scrim" || e.target.id==="modal") closeAll(); });
  document.addEventListener("keydown", e => { if (e.key==="Escape") closeAll(); });
  function modal(html){ $("#drawer").classList.remove("on"); $("#mbox").innerHTML = html; open($("#modal")); $("#mbox").scrollTop = 0; }
  function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 1800); }

  /* product view */
  function view(id){
    const p = PRODUCTS.find(x => x.id===id); let size = p.sizes.length===1 ? p.sizes[0] : "", qty = 1;
    modal(`<div class="pd"><div class="img">${art(p,"v"+id)}</div><div class="info">
      <div style="display:flex;justify-content:space-between;align-items:start;gap:10px"><span class="note">${esc(p.cat)}</span><button class="x" data-close aria-label="Close">${X}</button></div>
      <h2>${esc(p.name)}</h2><span class="p">${N(p.price)}</span><p class="note" style="font-size:15px">${esc(p.desc)}</p>
      ${p.sizes.length ? `<div><b style="font-size:14px">Size</b><div class="sizes" id="sizes" style="margin-top:8px">${p.sizes.map(s => `<button class="${s===size?"on":""}" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>` : ""}
      <div><b style="font-size:14px">Quantity</b><br><span class="qty" style="margin-top:8px"><button id="qd">−</button><span id="qv">1</span><button id="qi">+</button></span></div>
      <div class="err" id="perr"></div>
      <button class="btn btn-a btn-w" id="padd">Add to cart · ${N(p.price)}</button>
      <p class="note">Delivery across Lagos in 1–2 days · Free pickup in Yaba · Easy 7-day returns</p></div></div>`);
    const sz = $("#sizes"); if (sz) sz.onclick = e => { const b = e.target.closest("[data-s]"); if (!b) return; size = b.dataset.s; sz.querySelectorAll("button").forEach(x => x.classList.toggle("on", x===b)); $("#perr").textContent = ""; };
    const upd = () => { $("#qv").textContent = qty; $("#padd").textContent = `Add to cart · ${N(p.price*qty)}`; };
    $("#qd").onclick = () => { qty = Math.max(1, qty-1); upd(); }; $("#qi").onclick = () => { qty = Math.min(20, qty+1); upd(); };
    $("#padd").onclick = () => { if (p.sizes.length && !size){ $("#perr").textContent = "Choose a size first."; return; } add(p.id, size, qty); closeAll(); };
  }
  $("#grid").onclick = e => { const v = e.target.closest("[data-view]"), a = e.target.closest("[data-add]");
    if (a){ const p = PRODUCTS.find(x => x.id===+a.dataset.add); p.sizes.length>1 ? view(p.id) : add(p.id, p.sizes[0]||""); }
    else if (v) view(+v.dataset.view); };

  /* checkout */
  $("#toCheckout").onclick = () => { if (cart.length) checkout(); };
  function checkout(){
    const sub = subtotal(); let zone = ZONES[0];
    modal(`<div class="ck"><form class="f" id="ckf" novalidate>
      <div style="display:flex;justify-content:space-between;align-items:center"><h2>Checkout</h2><button type="button" class="x" data-close aria-label="Close">${X}</button></div>
      <h3>Contact</h3>
      <div class="two"><label>Full name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="080..." required></label></div>
      <label>Email (for your receipt)<input name="email" type="email" autocomplete="email" required></label>
      <h3>Delivery</h3>
      <div class="opts" id="zones">${ZONES.map((z,i) => `<label class="opt"><input type="radio" name="zone" value="${z.id}" ${i===0?"checked":""}>${esc(z.name)}<small>${z.fee?N(z.fee):"Free"} · ${esc(z.eta)}</small></label>`).join("")}</div>
      <label id="addrL">Delivery address<textarea name="addr" autocomplete="street-address" placeholder="House number, street, area"></textarea></label>
      <h3>Payment</h3>
      <div class="opts"><label class="opt"><input type="radio" name="pay" value="card" checked>Card, bank transfer or USSD<small>${STORE.PAYSTACK_KEY ? "Paystack test mode" : "Demo mode"}</small></label>
        <label class="opt"><input type="radio" name="pay" value="pod">Pay on delivery<small>Lagos only</small></label></div>
      <div class="err" id="cerr"></div>
      <button class="btn btn-a btn-w" id="payBtn" type="submit">Pay</button>
      <p class="note">${STORE.PAYSTACK_KEY ? "Test mode: use a Paystack test card. No real money moves." : "Demo mode: no card details are collected and no money moves."}</p>
    </form>
    <div class="s"><h3 style="margin:0">Order summary</h3>${cart.map(i => { const p = PRODUCTS.find(x => x.id===i.id); return `<div class="line"><span>${i.qty} × ${esc(p.name)}${i.size?" ("+esc(i.size)+")":""}</span><span>${N(p.price*i.qty)}</span></div>`; }).join("")}
      <div class="line" style="margin-top:6px"><span>Subtotal</span><span>${N(sub)}</span></div><div class="line"><span>Delivery</span><span id="dfee"></span></div><div class="line t"><span>Total</span><span id="tot"></span></div></div></div>`);
    const f = $("#ckf");
    const upd = () => { zone = ZONES.find(z => z.id===f.zone.value); $("#dfee").textContent = zone.fee ? N(zone.fee) : "Free"; $("#tot").textContent = N(sub+zone.fee); $("#payBtn").textContent = (f.pay.value==="pod" ? "Place order · " : "Pay ") + N(sub+zone.fee); $("#addrL").style.display = zone.id==="pickup" ? "none" : ""; };
    f.addEventListener("change", upd); f.addEventListener("input", () => $("#cerr").textContent = ""); upd();
    f.onsubmit = e => { e.preventDefault();
      const d = Object.fromEntries(new FormData(f)); const err = m => { $("#cerr").textContent = m; };
      if (!d.name || d.name.trim().length < 2) return err("Enter your full name.");
      if (!/^(\+?234|0)[789][01]\d{8}$/.test((d.phone||"").replace(/\s/g,""))) return err("Enter a valid Nigerian phone number, e.g. 08012345678.");
      if (!/^\S+@\S+\.\S+$/.test(d.email||"")) return err("Enter a valid email address.");
      if (zone.id!=="pickup" && (!d.addr || d.addr.trim().length < 8)) return err("Enter your delivery address.");
      if (d.pay==="pod" && !["mainland","island","pickup"].includes(zone.id)) return err("Pay on delivery is only available in Lagos.");
      const order = { no: "AD-" + Date.now().toString(36).toUpperCase().slice(-6), at: Date.now(), name: d.name.trim(), zone: zone.name, pay: d.pay==="pod" ? "Pay on delivery" : "Card",
        items: cart.map(i => ({...i})), total: sub + zone.fee };
      if (d.pay==="card" && STORE.PAYSTACK_KEY && /^pk_test_/.test(STORE.PAYSTACK_KEY)) return paystack(order, d.email);
      processing(order);
    };
  }
  function paystack(order, email){
    const go = () => { const h = PaystackPop.setup({ key: STORE.PAYSTACK_KEY, email, amount: order.total*100, currency: "NGN", ref: order.no,
      callback: () => complete(order), onClose: () => toast("Payment cancelled") }); h.openIframe(); };
    if (window.PaystackPop) return go();
    const s = document.createElement("script"); s.src = "https://js.paystack.co/v1/inline.js"; s.onload = go; s.onerror = () => processing(order); document.head.append(s);
  }
  function processing(order){
    $("#mbox").innerHTML = `<div class="ok"><div class="spin"></div><h2>Confirming your ${order.pay==="Card" ? "payment" : "order"}…</h2><p class="note">Demo mode: this is where the payment gateway would confirm the charge.</p></div>`;
    setTimeout(() => complete(order), 1600);
  }
  function complete(order){
    const orders = store.get("orders", []); orders.unshift(order); store.set("orders", orders); cart = []; save();
    $("#mbox").innerHTML = `<div class="ok"><div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></div>
      <h2>Thank you, ${esc(order.name.split(" ")[0])}!</h2><p class="note">Your order is confirmed. In a real store you'd get this by email and SMS.</p>
      <span class="ono">${order.no}</span>${track(order)}
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn btn-l" data-close>Continue shopping</button><button class="btn btn-a" id="seeAdmin">See it in the admin view</button></div></div>`;
    $("#seeAdmin").onclick = admin;
  }
  function track(o){
    const mins = (Date.now()-o.at)/60000, st = ["Order confirmed","Packed","Out for delivery","Delivered"];
    const idx = mins < 2 ? 0 : mins < 10 ? 1 : mins < 60 ? 2 : 3;
    return `<div class="steps">${st.map((s,i) => `<div class="st ${i<idx?"done":i===idx?"now":""}"><i></i>${s}</div>`).join("")}</div><p class="note">Demo timeline: status moves on over the next hour.</p>`;
  }
  $("#trackBtn").onclick = () => {
    const last = store.get("orders", [])[0];
    modal(`<div class="adm"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-family:var(--serif);font-size:26px">Track your order</h2><button class="x" data-close aria-label="Close">${X}</button></div>
      <label>Order number<input id="tno" placeholder="AD-XXXXXX" value="${last ? last.no : ""}"></label><div class="err" id="terr"></div><button class="btn btn-a" id="tgo">Track</button><div id="tres" style="display:grid;justify-items:center"></div></div>`);
    $("#tgo").onclick = () => { const o = store.get("orders", []).find(x => x.no === $("#tno").value.trim().toUpperCase());
      if (!o){ $("#terr").textContent = "We couldn't find that order. Place an order first, then try again."; $("#tres").innerHTML = ""; return; }
      $("#terr").textContent = ""; $("#tres").innerHTML = track(o); };
  };

  /* admin */
  function admin(){
    const orders = store.get("orders", []), rev = orders.reduce((s,o) => s+o.total, 0);
    modal(`<div class="adm"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-family:var(--serif);font-size:26px">Store admin</h2><button class="x" data-close aria-label="Close">${X}</button></div>
      <p class="note">A taste of the dashboard your team gets. Real stores add login, stock levels, refunds and reports.</p>
      <div class="kpis"><div class="kpi"><b>${orders.length}</b><span>Orders</span></div><div class="kpi"><b>${N(rev)}</b><span>Revenue</span></div><div class="kpi"><b>${orders.length ? N(rev/orders.length) : "—"}</b><span>Average order</span></div></div>
      ${orders.length ? `<div style="overflow:auto"><table><tr><th>Order</th><th>Customer</th><th>Delivery</th><th>Payment</th><th>Total</th><th>Status</th></tr>${orders.map(o => `<tr><td><b>${o.no}</b></td><td>${esc(o.name)}</td><td>${esc(o.zone)}</td><td>${esc(o.pay)}</td><td>${N(o.total)}</td><td><span class="pill">${o.pay==="Card"?"Paid":"Pending"}</span></td></tr>`).join("")}</table></div>
        <button class="rm" id="clr" style="justify-self:start">Clear demo orders</button>` : `<p class="empty">No orders yet. Place one to see it here.</p>`}</div>`);
    const c = $("#clr"); if (c) c.onclick = () => { store.set("orders", []); admin(); };
  }
  $("#adminBtn").onclick = admin;

  /* ===== AI shopping assistant (demo: runs fully in the browser) ===== */
  const AREAS = { island:["lekki","ajah","vi","victoria island","ikoyi","island","chevron","sangotedo","oniru"], mainland:["yaba","ikeja","surulere","mainland","gbagada","maryland","ogba","ikorodu","festac","oshodi","agege","magodo","ojota","ketu"],
    abuja:["abuja","fct","wuse","garki","maitama","gwarinpa","kubwa"], pickup:["pickup","pick up","pick-up","collect"] };
  const STATES = ["ibadan","oyo","ogun","abeokuta","port harcourt","rivers","enugu","kano","kaduna","benin","edo","delta","warri","asaba","owerri","imo","calabar","uyo","jos","ilorin","akure","ondo","osun","ekiti","anambra","onitsha","awka","kogi","kwara","sokoto","bauchi","plateau"];
  const SYN = { kaftan:["kaftan","caftan","kaftans"], shirt:["shirt","shirts","top"], fabric:["fabric","fabrics","material","yards","adire","kampala","ankara"], hat:["hat","cap"], bag:["bag","tote","handbag"],
    pillow:["pillow","cushion"], wrap:["wrap","gele","head wrap","headwrap","scarf"], agbada:["agbada","owambe","wedding","native","senator"], home:["home","decor","table","coaster","runner","pillow"], gift:["gift","present"] };
  const ai = { open:false, started:false };
  const B = $("#aiB");
  function say(html, who="bot"){ const d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; B.append(d); B.scrollTop = B.scrollHeight; return d; }
  function cards(list){ const d = document.createElement("div"); d.className = "pcards";
    d.innerHTML = list.map(p => `<div class="pc"><div class="th">${art(p,"ai"+p.id+Math.random().toString(36).slice(2,5))}</div><div><b>${esc(p.name)}</b><span>${N(p.price)}${p.sizes.length>1 ? " · sizes " + p.sizes.join(", ") : ""}</span></div><button data-aiadd="${p.id}">${p.sizes.length>1 ? "View" : "Add"}</button></div>`).join("");
    B.append(d); B.scrollTop = B.scrollHeight; }
  function sugs(list){ $("#aiS").innerHTML = list.map(t => `<button type="button">${esc(t)}</button>`).join(""); }
  function money(t){ const m = t.replace(/,/g,"").match(/(?:₦|n|naira\s*)?(\d+(?:\.\d+)?)\s*(k|thousand)?/i); if (!m) return null; let v = parseFloat(m[1]); if (m[2]) v *= 1000; return v >= 500 ? v : null; }
  function reply(raw){
    const t = " " + raw.toLowerCase().replace(/[?!.]/g," ") + " ";
    const has = arr => arr.some(w => t.includes(" " + w + " ") || t.includes(" " + w + "s ") || (w.includes(" ") && t.includes(w)));
    const ord = raw.toUpperCase().match(/AD-[A-Z0-9]{4,8}/);
    if (ord){ const o = store.get("orders", []).find(x => x.no === ord[0]);
      if (!o) return [`I couldn't find order <b>${esc(ord[0])}</b>. Please check the number in your confirmation message.`, null, ["Talk to a human","Show bestsellers"]];
      const mins = (Date.now()-o.at)/60000, st = mins<2 ? "confirmed and being prepared" : mins<10 ? "packed and waiting for the rider" : mins<60 ? "out for delivery" : "delivered";
      return [`Order <b>${o.no}</b> for ${esc(o.name.split(" ")[0])} is <b>${st}</b>.\nDelivery: ${esc(o.zone)} · Total ${N(o.total)}`, null, ["Delivery fees","Returns policy"]]; }
    if (has(["track","order status","where is my order","my order"])){ const last = store.get("orders", [])[0];
      return [last ? `Sure! Your latest order is <b>${last.no}</b>. Send me the order number to check its status, or tap it below.` : "Send me your order number (it looks like AD-XXXXXX) and I'll check it for you.", null, last ? [last.no] : ["Show bestsellers"]]; }
    if (has(["hi","hello","hey","good morning","good afternoon","good evening","howfa","how far"]) && t.trim().split(" ").length <= 4)
      return ["Hello! 👋 I'm Ada. I can help you find something, check delivery fees or track an order. What are you looking for today?", null, ["Kaftans under 50k","Delivery to Lekki","Gift ideas"]];
    if (has(["human","agent","person","customer care","call","whatsapp","speak to"]))
      return ["No problem. In a live store I'd pass this chat, with everything you've told me, to the team on WhatsApp so you don't repeat yourself. 🙂\nOur team is available Mon–Sat, 9am–6pm.", null, ["Delivery fees","Show bestsellers"]];
    if (has(["return","refund","exchange","change size"]))
      return ["You can return or exchange unworn items within <b>7 days</b> of delivery. Custom-made agbada sets can't be returned, but we'll fix any fitting issues free.", null, ["Delivery fees","Payment options"]];
    if (has(["pay","payment","transfer","card","ussd","pay on delivery","cash"]))
      return ["You can pay by <b>card, bank transfer or USSD</b> at checkout. <b>Pay on delivery</b> is available within Lagos.", null, ["Delivery fees","Show bestsellers"]];
    if (has(["size","sizes","measurement","fit","custom"]))
      return ["Clothing comes in S to XL (some up to XXL). The Ankara Fusion Agbada Set can be made to your measurements: choose <b>Custom</b> and we'll contact you.", null, ["Show clothing","Returns policy"]];
    let zone = null, place = "";
    const hit = ws => ws.find(w => t.includes(" " + w + " ") || (w.includes(" ") && t.includes(w)));
    for (const [z, words] of Object.entries(AREAS)){ const w = hit(words); if (w){ zone = z; place = w; } }
    if (!zone){ const w = hit(STATES); if (w){ zone = "states"; place = w; } }
    const cap = w => w.replace(/\b\w/g, c => c.toUpperCase()).replace(/^Vi$/,"VI").replace(/^Fct$/,"FCT");
    if (zone || has(["delivery","deliver","shipping","ship","how long"])){
      if (!zone) return ["Where should we deliver to? Tell me your area or state, like <i>Yaba</i>, <i>Lekki</i>, <i>Abuja</i> or <i>Ibadan</i>.", null, ["Lekki","Ikeja","Abuja","Port Harcourt"]];
      const z = ZONES.find(x => x.id === zone);
      return [z.id === "pickup" ? "You can pick up for <b>free</b> at our Yaba store, usually the same day you order." : `Delivery to <b>${esc(place && !["island","mainland","abuja"].includes(place) ? cap(place) + " (" + z.name + ")" : z.name)}</b> costs <b>${N(z.fee)}</b> and takes about <b>${esc(z.eta)}</b>.`, null, ["Show bestsellers","Payment options"]]; }
    // product search
    const max = /(under|below|less than|max|not more than|budget|within)/.test(t) ? money(t) : null;
    const min = /(above|over|more than|from)/.test(t) && !max ? money(t) : null;
    let list = PRODUCTS.slice(), matched = false;
    for (const [k, words] of Object.entries(SYN)) if (has(words)){ matched = true;
      list = list.filter(p => { const h = (p.name + " " + p.cat + " " + p.desc).toLowerCase();
        return k==="home" ? p.cat==="Home" : k==="gift" ? p.price <= 15000 : k==="fabric" ? p.cat==="Fabrics" : words.some(w => h.includes(w.replace(/s$/,""))); }); }
    for (const c of ["clothing","accessories","fabrics"]) if (t.includes(c.slice(0,-1))){ matched = true; list = list.filter(p => p.cat.toLowerCase() === c); }
    if (has(["bestseller","popular","best","trending","new","more"])){ matched = true; list = list.slice().sort((a,b) => b.price - a.price).slice(0,4); }
    if (has(["cheap","cheapest","affordable","lowest"])){ matched = true; list = list.slice().sort((a,b) => a.price - b.price).slice(0,4); }
    for (const col of ["blue","indigo","green","purple","orange","red","navy"]) if (t.includes(col)){ matched = true;
      const map = {blue:["#1e3a8a","#1e40af","#075985","#172554","#3730a3"],indigo:["#1e3a8a","#3730a3","#1e1b4b","#172554"],green:["#065f46","#0f766e"],purple:["#4c1d95","#1e1b4b"],orange:["#9a3412","#7c2d12"],red:["#9a3412","#7c2d12"],navy:["#172554","#1e1b4b"]};
      list = list.filter(p => map[col].includes(p.pal[0])); }
    if (max){ matched = true; list = list.filter(p => p.price <= max); }
    if (min){ matched = true; list = list.filter(p => p.price >= min); }
    if (matched){
      if (!list.length) return [`I couldn't find anything matching that${max ? " under " + N(max) : ""}. Here are some popular picks instead:`, PRODUCTS.slice(0,3), ["Cheapest items","Show fabrics"]];
      const show = list.slice(0,4);
      return [`Here ${show.length === 1 ? "is 1 option" : "are " + show.length + " options"}${max ? " under " + N(max) : ""}${list.length > 4 ? " (showing the top 4)" : ""}:`, show, ["Delivery fees","Returns policy","Gift ideas"]]; }
    return ["I'm not sure I got that. I can help with <b>products</b> (e.g. <i>kaftans under 50k</i>), <b>delivery fees</b>, <b>payments</b>, <b>returns</b> or <b>tracking an order</b>.", null, ["Kaftans under 50k","Delivery to Ikeja","Talk to a human"]];
  }
  function ask(text){
    text = text.trim(); if (!text) return; say(esc(text), "me"); $("#aiS").innerHTML = "";
    const typing = say('<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(() => { typing.remove(); const [msg, list, next] = reply(text); say(msg); if (list) cards(list); if (next) sugs(next); }, 650 + Math.min(900, text.length * 18));
  }
  function openAI(){ $("#ai").classList.add("on"); $("#aiFab").style.display = "none"; ai.open = true;
    if (!ai.started){ ai.started = true; say("Hi, I'm Ada 👋 I can find products, quote delivery to your area, and track your order. What can I help you with?"); sugs(["Kaftans under 50k","Delivery to Lekki","Gift ideas under 15k","Track my order"]); }
    setTimeout(() => $("#aiI").focus(), 200); }
  $("#aiFab").onclick = openAI;
  $("#aiX").onclick = () => { $("#ai").classList.remove("on"); $("#aiFab").style.display = ""; };
  $("#aiF").onsubmit = e => { e.preventDefault(); ask($("#aiI").value); $("#aiI").value = ""; };
  $("#aiS").onclick = e => { const b = e.target.closest("button"); if (b) ask(b.textContent); };
  B.onclick = e => { const b = e.target.closest("[data-aiadd]"); if (!b) return; const p = PRODUCTS.find(x => x.id === +b.dataset.aiadd);
    if (p.sizes.length > 1){ view(p.id); return; } add(p.id, p.sizes[0] || ""); say(`Added <b>${esc(p.name)}</b> to your cart 🛒`); sugs(["Delivery fees","Payment options","Show more"]); };
  if (/[?&]assistant=1/.test(location.search)) setTimeout(openAI, 500);

  drawGrid(); drawCart();
})();
