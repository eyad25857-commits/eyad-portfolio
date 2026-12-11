// Real stores. Colors come from each theme's config/settings_data.json.
// [name, category, label, background, text, button, accent, live url or "" if not public yet, screenshot]
const STORES = [
  ["Safa","beauty","Beauty & personal care","#ffffff","#1f1d24","#1f1d24","#ffe7ec","https://sa-fa.net/","sa-fa"],
  ["Selvori","beauty","K-beauty","#ffffff","#07142b","#2563eb","#e8eefb","https://shopselvori.com/","shopselvori"],
  ["Preplexo","beauty","Skincare & DIY kits","#ffffff","#1f1d24","#084ce8","#ffe7ec","https://preplexo.net/","preplexo"],
  ["Golden Glow","beauty","Luxury skincare · Arabic","#0B0A09","#CB9F4D","#CB9F4D","#1c1812","",""],
  ["The Light Aura","beauty","Brightening skincare","#faf6f3","#2a1f24","#b86b7a","#f5ebe6","",""],
  ["Wezza Femme","fashion","Women's lifestyle","#ffffff","#393937","#E84E1A","#f1eeec","https://wezzafemme.com/","wezzafemme"],
  ["Divauraa","fashion","Charm bracelet kits","#ffffff","#1f1d24","#1f1d24","#ffe7ec","https://divauraa.com/","divauraa"],
  ["Cossplays","fashion","Hero-inspired jewelry","#f3eee6","#14080b","#5f1f2a","#f7dcc6","soon",""],
  ["Dimainna","fashion","Streetwear","#ffffff","#0f1d45","#0f1d45","#ffe7ec","",""],
  ["Veloraty","fashion","Curated lifestyle","#ead9c0","#564e25","#564e25","#ffffff","",""],
  ["Valled","fashion","Streetwear","#ffffff","#1f1d24","#5a318f","#d5f0ef","https://valledd.com/","valledd"],
  ["Kidooraa","kids","Toys & games","#ffffff","#5a318f","#5a318f","#d5f0ef","soon",""],
  ["Orrvellaa","kids","Kids & STEM","#ffffff","#0a152d","#0055ef","#f4f7fc","soon",""],
  ["Ventoraa","kids","Kids & toys","#f4f7fc","#0a152d","#0055ef","#ffffff","soon",""],
  ["Vendacta","tech","Smart home & gadgets","#ffffff","#1f1d24","#121212","#ececec","https://vendacta.com/","vendacta"],
  ["Perspectaa","tech","Tech hardware","#ffffff","#121212","#0040ff","#e9eeff","",""],
  ["Nexamart","general","Marketplace","#ffffff","#19325c","#E33054","#F2F5FA","https://nexamart.net/","nexamart"],
  ["Norevaa","general","Bold everyday","#FDFBC2","#100F0D","#F14A1C","#F8F234","https://norevaa.store/","norevaa"],
  ["Novoraa","general","Curated goods","#ffffff","#1f1d24","#051136","#ffe7ec","https://novoraa.shop/","novoraa"],
  ["The Vega","general","Everyday finds","#ede4da","#070707","#440518","#ffffff","https://thevega.net/","thevega"],
  ["Elvaroo","general","Multi-category","#ffffff","#1f1d24","#c11d1e","#fbeaea","https://elvaroo.shop/","elvaroo"],
  ["Hozyfi","general","Everyday essentials","#ffffff","#0d1f35","#0a8efb","#e6f3ff","https://hozyfi.com/","hozyfi"],
  ["Ebin Stores","general","Nutrition & daily","#ffffff","#1f1d24","#007979","#ffe2af","https://ebin-stores.com/","ebin-stores"],
  ["Mavoraa","general","Online catalog","#ffffff","#202020","#E24C13","#f2f2f2","soon",""],
  ["Pettova","general","Home & family","#ffffff","#03265c","#fb7f20","#FFF5EB","",""],
  ["Grabora","general","Multi-category","#ffffff","#1f1d24","#ab2efb","#f4e6ff","",""],
  ["Elvanto","general","Lifestyle","#f6efe8","#1f1d24","#600919","#ffffff","",""],
  ["Carteloo","general","Health & daily","#f7f9f8","#11231c","#f1aa2b","#113d2c","",""],
  ["One Kartt","general","Everyday store","#ffffff","#00284e","#ff6e04","#e6edf4","",""],
  ["Kartivo","general","Health & wellness","#f0f9fa","#1f1d24","#0c919a","#e6f4f5","",""],
  ["Olivraa","general","Everyday store","#ffffff","#202020","#672e94","#efe6f6","",""],
  ["Veloraa","general","Everyday store","#ffffff","#1a1e35","#0f3db3","#eef2fb","",""],
];

const wall = document.getElementById("wall");
const rot = i => ((i * 37) % 7 - 3) * 0.8 + "deg";
const host = u => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
const FEATURED = new Set([...document.querySelectorAll(".polaroid h3")].map(h => h.textContent.trim().toLowerCase()));
const isFeatured = n => [...FEATURED].some(f => n.toLowerCase().startsWith(f) || f.startsWith(n.toLowerCase()));
const rank = s => (s[8] ? 0 : 2) + (isFeatured(s[0]) ? 1 : 0);
const ORDER = [...STORES].sort((a, b) => rank(a) - rank(b));
const SHOWN = 6;
wall.innerHTML = ORDER.map(([n, cat, kind, bg, fg, btn, alt, url, shot], i) => {
  const style = `--bg:${bg};--fg:${fg};--btn:${btn};--r:${rot(i)}`;
  const inner = shot
    ? `<div class="tile-shot"><img src="assets/img/shots/${shot}.jpg" alt="${n} homepage" loading="lazy"></div>
       <div class="tile-foot"><b>${n}</b><span class="kind">${kind}</span><span class="go">${host(url)} ↗</span></div>`
    : `<b>${n}</b><div class="bar"></div><span class="kind">${kind}</span>
       ${url && url !== "soon" ? `<span class="go">${host(url)} ↗</span>` : `<span class="soon">${url === "soon" ? "launching soon" : "private build"}</span>`}
       <div class="pal"><i style="--c:${bg}"></i><i style="--c:${alt}"></i><i style="--c:${btn}"></i></div>`;
  const cls = `tile reveal${shot ? " has-shot" : ""}${i >= SHOWN ? " more" : ""}`;
  return url && url !== "soon"
    ? `<a class="${cls}" data-cat="${cat}" style="${style}" href="${url}" target="_blank" rel="noopener" aria-label="${n} — ${kind}, opens ${host(url)}">${inner}</a>`
    : `<div class="${cls}" data-cat="${cat}" style="${style}" role="group" aria-label="${n} — ${kind}">${inner}</div>`;
}).join("");

const live = STORES.filter(s => s[7] && s[7] !== "soon").length;
const lc = document.getElementById("liveCount"); if (lc) lc.textContent = live;

document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => {
    x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b);
  });
  const f = b.dataset.f;
  if (f !== "all") setWall(true);
  wall.querySelectorAll(".tile").forEach(t => t.classList.toggle("hide", f !== "all" && t.dataset.cat !== f));
}));

// show 6 stores, then reveal the rest
const moreBtn = document.getElementById("moreStores");
wall.classList.add("collapsed");
function setWall(open) {
  wall.classList.toggle("collapsed", !open);
  moreBtn.setAttribute("aria-expanded", open);
  moreBtn.querySelector(".ms-label").textContent = open ? "Show fewer stores" : `See all ${STORES.length} stores`;
  if (!open) document.getElementById("stores").scrollIntoView({ behavior: "smooth" });
}
moreBtn.querySelector(".ms-count").textContent = "+" + (STORES.length - SHOWN);
moreBtn.querySelector(".ms-faces").innerHTML = ORDER.slice(SHOWN, SHOWN + 5)
  .map(([n, , , bg, fg, btn]) => `<i style="--c:${btn};--f:${bg}">${n[0]}</i>`).join("");
moreBtn.addEventListener("click", () => setWall(wall.classList.contains("collapsed")));

// torn paper edges
function tornPath(seed) {
  let s = seed, pts = [];
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let x = 0; x <= 100; x += 1.2 + rnd() * 2.2) pts.push([x, 18 + rnd() * 64]);
  pts.push([100, 50]);
  return pts;
}
document.querySelectorAll(".torn").forEach((el, k) => {
  ["top", "bottom"].forEach((side, j) => {
    const p = tornPath(17 + k * 11 + j * 5);
    const poly = side === "top"
      ? ["0% 100%", ...p.map(([x, y]) => `${x}% ${y}%`), "100% 100%"]
      : ["0% 0%", ...p.map(([x, y]) => `${x}% ${y}%`), "100% 0%"];
    const edge = document.createElement("i");
    edge.className = "edge edge-" + side;
    edge.style.clipPath = `polygon(${poly.join(",")})`;
    el.appendChild(edge);
  });
});

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll(".reveal, .polaroid, .notes li").forEach((el, i) => {
  el.classList.add("reveal");
  if (el.classList.contains("tile")) el.style.transitionDelay = (i % 5) * 45 + "ms";
  io.observe(el);
});

document.getElementById("yr").textContent = new Date().getFullYear();

// phone / tablet menu
(() => {
  const bar = document.querySelector(".topbar"), btn = bar.querySelector(".menu-btn");
  const set = open => { bar.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => set(!bar.classList.contains("open")));
  bar.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && bar.classList.contains("open")) { set(false); btn.focus(); }
  });
  document.addEventListener("click", e => { if (!bar.contains(e.target)) set(false); });
})();
