// UI/UX case studies, taken from behance.net/eyadmohamed2410
const CASES = [
  {
    slug: "cnc", n: 20, cover: 1, accent: "#B6F23A", dark: true,
    title: "CNC Fitness", kicker: "Mobile app · Health & fitness",
    behance: "https://www.behance.net/gallery/256964043/CNC-Fitness-UIUX-Design-Case-Study",
    meta: [["Type", "Mobile app"], ["Time", "4 weeks"], ["Year", "2026"], ["Team", "Team project"]],
    summary: "A fitness app that helps people track workouts, follow healthy habits and stay motivated — with AI coaching, nutrition and food plans, and clear progress tracking. Built on a design system of 100+ variable tokens, in both dark and light mode.",
    steps: ["Overview", "Target audience", "Problem & solution", "Logo", "User flow", "Typography", "Design system", "Wireframes", "Dark & light UI", "AI coaching"],
    picks: [14, 16, 17, 19, 12],
  },
  {
    slug: "elezaby", n: 24, cover: 1, accent: "#4C8DFF", dark: true,
    title: "Elezaby UX Audit", kicker: "UX audit & redesign · Pharmacy app",
    behance: "https://www.behance.net/gallery/248611103/UX-Audit-elezaby-pharmacy-app-Redesign",
    meta: [["Type", "UX audit"], ["Method", "Nielsen's 10 heuristics"], ["Year", "2026"], ["Team", "Team project"]],
    summary: "A UX audit of a well-known Egyptian pharmacy app. We ran usability testing and a heuristic evaluation, built a persona, then redesigned every problem screen side by side — before and after — ending in a full light and dark high-fidelity UI.",
    steps: ["About", "Problem", "Persona", "Usability testing", "Heuristic evaluation", "Before / after", "Low-fi", "Design system", "Light & dark UI"],
    picks: [8, 13, 7, 21, 22],
  },
  {
    slug: "foodio", n: 18, cover: 1, accent: "#3DAA4E", dark: false,
    title: "Foodio", kicker: "Mobile app · Food delivery",
    behance: "https://www.behance.net/gallery/244178821/Foodio-Delivery-app",
    meta: [["Type", "Mobile app"], ["Process", "Design thinking"], ["Year", "2026"], ["Team", "Team project"]],
    summary: "A food delivery app that fixes real ordering pain: slow delivery, no multi-restaurant orders, weak rewards and hidden fees. Research came first — interviews, a survey, SWOT, an empathy map and a persona — then user flows, a design system and the UI.",
    steps: ["Problem", "Interviews", "Survey", "SWOT", "Empathy map", "Persona", "User flow", "Design system", "UI design"],
    picks: [2, 7, 9, 13, 16],
  },
  {
    slug: "styleon", n: 13, cover: 1, accent: "#5B2BE0", dark: false,
    title: "Style ON", kicker: "Mobile app · Fashion e-commerce",
    behance: "https://www.behance.net/gallery/243725313/Style-ON-Fashion-app",
    meta: [["Type", "Mobile app"], ["Process", "Design thinking"], ["Year", "2026"], ["Team", "Solo"]],
    summary: "A fashion shopping app that makes finding and buying clothes quick and simple. The study covers interviews, a survey, SWOT, persona and storyboard, then a user flow, colour system and screens from onboarding to payment.",
    steps: ["Overview", "Interviews", "Survey", "SWOT", "Persona", "Storyboard", "User flow", "Colour system", "UI design"],
    picks: [3, 5, 8, 10, 12],
  },
];

// Best UI screens across the studies
const SCREENS = [
  ["cnc", 14, "CNC · UI design"], ["elezaby", 21, "Elezaby · Light mode"], ["cnc", 17, "CNC · Workouts"],
  ["foodio", 13, "Foodio · Home"], ["cnc", 12, "CNC · Dark & light"], ["elezaby", 22, "Elezaby · Dark mode"],
  ["cnc", 19, "CNC · AI coaching"], ["foodio", 16, "Foodio · Smart chat"], ["cnc", 16, "CNC · Home"],
  ["foodio", 14, "Foodio · Product"], ["elezaby", 9, "Elezaby · Before / after"], ["cnc", 18, "CNC · Nutrition"],
];

const pad = n => String(n).padStart(2, "0");
const img = (slug, n, thumb) => `assets/behance/${slug}/${thumb ? "t/" : ""}${pad(n)}.jpg`;

document.getElementById("cases").innerHTML = CASES.map((c, i) => `
  <article class="case reveal ${c.dark ? "is-dark" : ""}" style="--acc:${c.accent};--acc-ink:${c.accent === "#B6F23A" ? "#111" : "#fff"}">
    <button class="case-cover" data-open="${i}" data-at="${c.cover}" style="--r:${i % 2 ? 2 : -2}deg" aria-label="Open the ${c.title} case study">
      <i class="tape"></i>
      <img src="${img(c.slug, c.cover)}" alt="${c.title} case study cover" loading="lazy">
      <span class="case-no">CASE ${pad(i + 1)}</span>
    </button>
    <div class="case-body">
      <p class="kicker">${c.kicker}</p>
      <h3 class="display">${c.title}</h3>
      <dl class="meta">${c.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <p class="summary">${c.summary}</p>
      <ol class="steps">${c.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      <div class="strip">${c.picks.map(p => `<button data-open="${i}" data-at="${p}" aria-label="Open slide ${p} of ${c.title}"><img src="${img(c.slug, p, true)}" alt="" loading="lazy"></button>`).join("")}</div>
      <div class="case-cta">
        <button class="btn-red" data-open="${i}" data-at="1">Open full case study · ${c.n} slides</button>
        <a class="btn-line" href="${c.behance}" target="_blank" rel="noopener">Behance ↗</a>
      </div>
    </div>
  </article>`).join("");

document.getElementById("screens").innerHTML = SCREENS.map(([slug, n, label], i) => {
  const ci = CASES.findIndex(c => c.slug === slug);
  return `<button class="screen reveal" style="--r:${((i * 5) % 5 - 2) * .7}deg" data-open="${ci}" data-at="${n}">
    <img src="${img(slug, n)}" alt="${label}" loading="lazy"><span>${label}</span></button>`;
}).join("");

// Viewer: the whole case study, slide after slide, like on Behance
const viewer = document.getElementById("viewer");
const vBody = viewer.querySelector(".v-body");
const vTitle = viewer.querySelector(".v-title");
const vLink = viewer.querySelector(".v-behance");
let lastFocus = null;

function openCase(i, at) {
  const c = CASES[i];
  lastFocus = document.activeElement;
  vTitle.textContent = `${c.title} — ${c.kicker}`;
  vLink.href = c.behance;
  vBody.innerHTML = Array.from({ length: c.n }, (_, k) =>
    `<img id="s${k + 1}" src="${img(c.slug, k + 1)}" alt="${c.title}, slide ${k + 1} of ${c.n}" ${k + 1 < at - 1 ? 'loading="lazy"' : ""}>`).join("");
  viewer.hidden = false;
  document.body.style.overflow = "hidden";
  viewer.querySelector(".v-close").focus();
  const target = vBody.querySelector("#s" + at);
  requestAnimationFrame(() => { vBody.scrollTop = at > 1 ? target.offsetTop - 70 : 0; });
  // images above the target can change height while loading — keep the target in place
  if (at > 1) vBody.querySelectorAll("img").forEach(im => im.addEventListener("load", () => {
    if (im.offsetTop < target.offsetTop && !viewer.dataset.moved) vBody.scrollTop = target.offsetTop - 70;
  }));
  delete viewer.dataset.moved;
  vBody.addEventListener("wheel", () => (viewer.dataset.moved = 1), { once: true });
  vBody.addEventListener("touchmove", () => (viewer.dataset.moved = 1), { once: true });
}
function closeCase() {
  viewer.hidden = true;
  document.body.style.overflow = "";
  vBody.innerHTML = "";
  if (lastFocus) lastFocus.focus();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-open]");
  if (b) openCase(+b.dataset.open, +b.dataset.at);
});
viewer.querySelector(".v-close").addEventListener("click", closeCase);
viewer.addEventListener("click", e => { if (e.target === viewer) closeCase(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) closeCase(); });
