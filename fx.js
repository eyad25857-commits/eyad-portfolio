// LIQUID LAYER — glass cards, liquid buttons, cursor, split headings, scroll motion
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Cairo clock in the footer (runs even with reduced motion)
  const clock = document.getElementById("cairoTime");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick(); setInterval(tick, 15000);
  }
  if (calm) return;

  // shared liquid displacement filter
  document.body.insertAdjacentHTML("beforeend",
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="liquid" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence id="lqNoise" type="fractalNoise" baseFrequency="0.012 0.028" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap id="lqMap" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
     <div class="progress" aria-hidden="true"></div>`);
  const map = document.getElementById("lqMap"), noise = document.getElementById("lqNoise");
  let rippleOn = null, rippleRAF = 0;
  function ripple(card) {
    if (!card.querySelector("img")) return;
    if (rippleOn && rippleOn !== card) rippleOn.classList.remove("lq-ripple");
    rippleOn = card; card.classList.add("lq-ripple");
    cancelAnimationFrame(rippleRAF);
    const t0 = performance.now(), dur = 950;
    const step = now => {
      const t = Math.min((now - t0) / dur, 1);
      map.setAttribute("scale", (34 * Math.sin(Math.PI * t) * (1 - t * .4)).toFixed(2));
      noise.setAttribute("baseFrequency", `${(.012 + t * .01).toFixed(4)} ${(.028 - t * .012).toFixed(4)}`);
      if (t < 1) rippleRAF = requestAnimationFrame(step);
      else { card.classList.remove("lq-ripple"); map.setAttribute("scale", 0); }
    };
    rippleRAF = requestAnimationFrame(step);
  }

  // ---- liquid glass cards ----
  const cards = $$(".polaroid, .tile, .notes li, .case-cover, .cert");
  cards.forEach(card => {
    card.classList.add("lq");
    card.insertAdjacentHTML("beforeend", '<i class="lq-gloss" aria-hidden="true"></i>');
    card.addEventListener("pointerenter", () => ripple(card));
    if (!fine) return;
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      card.classList.add("hov");
      card.style.setProperty("--mx", (px + .5) * 100 + "%");
      card.style.setProperty("--my", (py + .5) * 100 + "%");
      const ang = Math.hypot(px, py) * 16;
      if (ang > .2) card.style.rotate = `${(-py).toFixed(3)} ${px.toFixed(3)} 0 ${ang.toFixed(2)}deg`;
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("hov");
      const cur = card.style.rotate.split(" ");
      if (cur.length === 4) card.style.rotate = `${cur[0]} ${cur[1]} 0 0deg`;
    });
  });

  // staggered reveal for card grids
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); io.unobserve(e.target);
    setTimeout(() => (e.target.style.transitionDelay = ""), 1400);
  }), { threshold: .12 });
  $$(".tile, .cert, .polaroid, .notes li").forEach(el => {
    const sibs = [...el.parentElement.children];
    el.classList.add("reveal");
    el.style.transitionDelay = (sibs.indexOf(el) % 6) * 80 + "ms";
    io.observe(el);
  });

  // ---- liquid buttons + magnetic pull ----
  $$(".btn-red, .btn-line, .links a, .stamp, .filters button, .wa-btn, .to-top, .more-stores").forEach(b => {
    b.classList.add("lqb");
    const at = e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--bx", e.clientX - r.left + "px");
      b.style.setProperty("--by", e.clientY - r.top + "px");
    };
    b.addEventListener("pointerenter", at);
    b.addEventListener("pointerleave", e => { at(e); b.style.translate = ""; });
    if (fine) b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 14}px ${((e.clientY - r.top) / r.height - .5) * 12}px`;
    });
  });

  // ---- split headings: letters rise like liquid ----
  const hio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); hio.unobserve(e.target); }
  }), { threshold: .3 });
  const split = (el, cls) => {
    const text = el.textContent.trim(); let i = 0;
    el.setAttribute("aria-label", el.getAttribute("aria-label") || text);
    el.innerHTML = text.split(/\s+/).map(w =>
      `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="${cls}" style="--i:${i++}">${c.replace("&", "&amp;").replace("<", "&lt;")}</span>`).join("")}</span>`
    ).join(" ");
  };
  $$(".display").forEach(h => { if (!h.children.length) { split(h, "ch"); h.classList.add("split"); hio.observe(h); } });
  let mi = 0;
  $$(".mega > span:not(.o-badge)").forEach(s => {
    s.innerHTML = [...s.textContent].map(c => `<span class="ch" style="--i:${mi++}">${c}</span>`).join("");
    if (mi === 5) mi++; // leave a beat for the O badge
  });

  // ---- scroll: progress drop + band text skews with speed ----
  const prog = document.querySelector(".progress"), band = $$(".band-type span");
  let lastY = scrollY, sk = 0, raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.setProperty("--p", Math.max(.0001, scrollY / max).toFixed(4));
      const v = scrollY - lastY; lastY = scrollY;
      sk = Math.max(-14, Math.min(14, v * .35));
      band.forEach(s => s.style.setProperty("--sk", sk.toFixed(2) + "deg"));
      clearTimeout(onScroll.t);
      onScroll.t = setTimeout(() => band.forEach(s => s.style.setProperty("--sk", "0deg")), 120);
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---- liquid cursor ----
  if (!fine) return;
  const cur = document.createElement("div");
  cur.className = "blob-cur"; cur.setAttribute("aria-hidden", "true");
  document.body.appendChild(cur);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, moving = 0;
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY; cur.classList.add("on");
    const hot = e.target.closest("a, button, .lq, [data-cert], .filters button");
    cur.classList.toggle("big", !!hot);
    if (!moving) { moving = 1; requestAnimationFrame(loop); }
  });
  document.addEventListener("pointerleave", () => cur.classList.remove("on"));
  addEventListener("pointerdown", () => cur.classList.add("press"));
  addEventListener("pointerup", () => cur.classList.remove("press"));
  function loop() {
    const dx = x - cx, dy = y - cy;
    cx += dx * .2; cy += dy * .2;
    const v = Math.min(Math.hypot(dx, dy) / 60, .6), a = Math.atan2(dy, dx) * 180 / Math.PI;
    cur.style.transform = `translate(${cx}px,${cy}px) rotate(${a}deg) scale(${1 + v},${1 - v * .6})`;
    if (Math.abs(dx) + Math.abs(dy) > .3) requestAnimationFrame(loop); else moving = 0;
  }
})();
