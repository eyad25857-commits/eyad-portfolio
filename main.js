// Each store's colors come from its theme's config/settings_data.json
// [name, category, label, background, text, button, accent background]
const STORES = [
  ["Golden Glow","beauty","Luxury skincare · Arabic","#0B0A09","#CB9F4D","#CB9F4D","#1c1812"],
  ["Safa","beauty","Beauty & personal care","#ffffff","#1f1d24","#1f1d24","#ffe7ec"],
  ["Korean Selvori","beauty","K-beauty","#ffffff","#07142b","#2563eb","#e8eefb"],
  ["The Light Aura","beauty","Brightening skincare","#faf6f3","#2a1f24","#b86b7a","#f5ebe6"],
  ["Selvoriii","beauty","Collagen skincare","#fdfdfd","#1f1d24","#1f1d24","#f1f1f1"],
  ["Perplexa","beauty","Skincare","#ffffff","#1f1d24","#084ce8","#ffe7ec"],
  ["Preplexo","fashion","DIY charm kits","#ffffff","#1f1d24","#084ce8","#ffe7ec"],
  ["Cossplays","fashion","Hero-inspired jewelry","#f3eee6","#14080b","#5f1f2a","#f7dcc6"],
  ["Dimainna","fashion","Streetwear","#ffffff","#0f1d45","#0f1d45","#ffe7ec"],
  ["Divuraa","fashion","Gift kits","#ffffff","#1f1d24","#1f1d24","#ffe7ec"],
  ["Veloraty","fashion","Curated lifestyle","#ead9c0","#564e25","#564e25","#ffffff"],
  ["Kidora","kids","Toys & games","#ffffff","#5a318f","#5a318f","#d5f0ef"],
  ["Valled","kids","Toys & crafts","#ffffff","#1f1d24","#5a318f","#d5f0ef"],
  ["Orvelaa","kids","Kids & STEM","#ffffff","#0a152d","#0055ef","#f4f7fc"],
  ["Ventoraa","kids","Kids & toys","#f4f7fc","#0a152d","#0055ef","#ffffff"],
  ["Pettova","general","Home & family","#ffffff","#03265c","#fb7f20","#FFF5EB"],
  ["Perspectaa","tech","Tech hardware","#ffffff","#121212","#0040ff","#e9eeff"],
  ["Vendecta","tech","Consumer tech","#ffffff","#1f1d24","#121212","#ececec"],
  ["Nexmart","general","Marketplace","#ffffff","#19325c","#E33054","#F2F5FA"],
  ["Norevaa","general","Bold everyday","#FDFBC2","#100F0D","#F14A1C","#F8F234"],
  ["Mavoraa","general","Online catalog","#ffffff","#202020","#E24C13","#f2f2f2"],
  ["The Vega","general","Everyday finds","#ede4da","#070707","#440518","#ffffff"],
  ["Novora","general","Curated goods","#ffffff","#1f1d24","#051136","#ffe7ec"],
  ["Grabora","general","Multi-category","#ffffff","#1f1d24","#ab2efb","#f4e6ff"],
  ["Elvaroo","general","Multi-category","#ffffff","#1f1d24","#c11d1e","#fbeaea"],
  ["Elvanto","general","Lifestyle","#f6efe8","#1f1d24","#600919","#ffffff"],
  ["Carteloo","general","Health & daily","#f7f9f8","#11231c","#f1aa2b","#113d2c"],
  ["One Kartt","general","Everyday store","#ffffff","#00284e","#ff6e04","#e6edf4"],
  ["Hozify","general","Everyday essentials","#ffffff","#0d1f35","#0a8efb","#e6f3ff"],
  ["Kartivo","general","Health & wellness","#f0f9fa","#1f1d24","#0c919a","#e6f4f5"],
  ["Ebbin","general","Nutrition & daily","#ffffff","#1f1d24","#007979","#ffe2af"],
  ["Olivraa","general","Everyday store","#ffffff","#202020","#672e94","#efe6f6"],
  ["Veloraa","general","Everyday store","#ffffff","#1a1e35","#0f3db3","#eef2fb"],
  ["Wezza","general","Everyday store","#ffffff","#393937","#E84E1A","#f1eeec"],
];

// wall
const wall = document.getElementById("wall");
wall.innerHTML = STORES.map(([n, cat, kind, bg, fg, btn, alt]) => `
  <div class="tile reveal" data-cat="${cat}" tabindex="0" aria-label="${n}, ${kind}">
    <div class="mini" style="--bg:${bg};--fg:${fg};--btn:${btn};--alt:${alt}"><b>${n}</b></div>
    <div class="meta">
      <div class="kind">${kind}</div>
      <div class="pal"><i style="--c:${bg}"></i><i style="--c:${alt}"></i><i style="--c:${btn}"></i><i style="--c:${fg}"></i></div>
      <div class="hex">${btn.toUpperCase()} · ${fg.toUpperCase()}</div>
    </div>
  </div>`).join("");

// filters
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  wall.querySelectorAll(".tile").forEach(t => t.classList.toggle("hide", f !== "all" && t.dataset.cat !== f));
}));

// marquee
const names = STORES.map(s => `<span>${s[0]}</span>`).join("");
document.getElementById("marquee").innerHTML = names + names;

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  if (el.classList.contains("tile")) el.style.transitionDelay = (i % 6) * 50 + "ms";
  io.observe(el);
});

// count up
const nio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, t0 = performance.now();
  const step = t => { const p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); nio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(el => nio.observe(el));

// nav border
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

document.getElementById("yr").textContent = new Date().getFullYear();
