// Open a certificate in the full-screen viewer
(() => {
  const viewer = document.getElementById("viewer");
  const body = viewer.querySelector(".v-body");
  const link = viewer.querySelector(".v-behance");
  document.querySelectorAll("[data-cert]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    viewer.querySelector(".v-title").textContent = b.dataset.title;
    link.href = "https://www.linkedin.com/in/eyad-mohamed-ui-ux/details/certifications/";
    link.textContent = "LinkedIn ↗";
    body.innerHTML = `<img class="v-cert" src="${b.dataset.cert}" alt="${b.querySelector("img").alt}">`;
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    viewer.querySelector(".v-close").focus();
  }));
  // put the case-study label back whenever the viewer closes
  new MutationObserver(() => { if (viewer.hidden) link.textContent = "Behance ↗"; })
    .observe(viewer, { attributes: true, attributeFilter: ["hidden"] });
})();
