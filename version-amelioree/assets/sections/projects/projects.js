// Grille de projets (formations, sites, documents), filtres, et visionneuse de documents confidentiels.
import { ICONS } from "../../core/icons.js";
import { CONTACT } from "../../core/config.js";
import { PROJECTS } from "./projects.data.js";
import { openDashboardDemo } from "./dashboard-demo.js";

const PROJECT_TYPE_LABEL = { formation: "Formation", site: "Site Web", document: "Document", dashboard: "Dashboard" };
const PROJECT_TYPE_ICON = { formation: ICONS.cert, site: ICONS.globe, document: ICONS.document, dashboard: ICONS.document };

function projectMedia(p){
  const img = (p.type === "document" || p.type === "dashboard") ? p.cover : p.image;
  if(img) return `<img src="${img}" alt="${p.title}" loading="lazy" data-fallback-type="${p.type}">`;
  return `<span class="project-placeholder-ic">${PROJECT_TYPE_ICON[p.type]}</span>`;
}

function projectCTA(p, idx){
  if(p.type === "site"){
    return `<a class="project-cta" href="${p.link}" target="_blank" rel="noopener">Visiter le site ${ICONS.external}</a>`;
  }
  if(p.type === "document"){
    return `<button class="project-cta" type="button" data-doc-open="${idx}">Consulter l'aperçu ${ICONS.external}</button>`;
  }
  if(p.type === "dashboard"){
    return `<button class="project-cta" type="button" data-demo-open="${idx}">Voir la démo animée ${ICONS.external}</button>`;
  }
  if(p.link){
    return `<a class="project-cta" href="${p.link}" target="_blank" rel="noopener">En savoir plus ${ICONS.external}</a>`;
  }
  return ``;
}

let projectsGrid;

// v2 : remplace une image de carte manquante par l'icône du type (l'ancien onerror inline
// provoquait une erreur JavaScript « Unexpected number » à cause des guillemets du SVG).
document.addEventListener("error", (e) => {
  const img = e.target;
  if(!(img instanceof HTMLImageElement) || !img.dataset.fallbackType) return;
  const span = document.createElement("span");
  span.className = "project-placeholder-ic";
  span.innerHTML = PROJECT_TYPE_ICON[img.dataset.fallbackType] || ICONS.document;
  img.replaceWith(span);
}, true);

function renderProjects(filter){
  if(!projectsGrid) return;
  const list = PROJECTS
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      if(filter === "all") return true;
      if(filter === "ressource") return p.type === "formation" || p.type === "document" || p.type === "dashboard";
      return p.type === filter;
    });
  const total = String(list.length).padStart(2, "0");
  projectsGrid.innerHTML = list.map(({ p, idx }, n) => `
    <div class="project-card" data-reveal>
      <div class="project-media">${projectMedia(p)}<span class="project-index">Réalisation ${String(n + 1).padStart(2, "0")} / ${total}</span></div>
      <div class="project-body">
        <span class="project-badge project-badge-${p.type}">${p.kind || PROJECT_TYPE_LABEL[p.type]}</span>
        <h3>${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        ${p.category ? `<p class="project-meta">${p.category}</p>` : ``}
        ${projectCTA(p, idx)}
      </div>
    </div>
  `).join("") || `<p class="muted">Aucun projet dans cette catégorie pour le moment.</p>`;
}

function initFilters(){
  const projectFiltersEl = document.getElementById("projectFilters");
  if(!projectFiltersEl) return;
  projectFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if(!btn) return;
    projectFiltersEl.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b === btn));
    renderProjects(btn.dataset.filter);
    projectsGrid.querySelectorAll(".project-card").forEach(c => c.classList.add("in"));
  });
}

// ---- visionneuse de documents (lightbox) ----
const MAX_PREVIEW_PAGES = 5;
let currentDocProject = null;
let currentDocIndex = 0;

function docWaLink(p){
  const msg = `Bonjour Edem, j'ai consulté l'aperçu du document "${p.title}" sur votre portfolio et je souhaiterais en voir l'intégralité.`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function buildDocSlides(p){
  const imgs = [p.cover, ...(p.pages || [])].filter(Boolean).slice(0, MAX_PREVIEW_PAGES);
  const slides = imgs.map(src => ({ type: "image", src }));
  if(!slides.length) slides.push({ type: "placeholder" });
  slides.push({ type: "locked" });
  return slides;
}

function renderDocSlide(){
  const slides = buildDocSlides(currentDocProject);
  const slide = slides[currentDocIndex];
  const slidesEl = document.getElementById("docSlides");
  if(slide.type === "image"){
    slidesEl.innerHTML = `<img src="${slide.src}" alt="${currentDocProject.title} — page ${currentDocIndex + 1}" decoding="async" data-doc-fallback><button class="doc-expand" type="button" data-expand aria-label="Agrandir en plein écran">${ICONS.expand}<span>Plein écran</span></button>`;
    const docImg = slidesEl.querySelector("img[data-doc-fallback]");
    docImg?.addEventListener("error", () => {
      slidesEl.innerHTML = `<div class="doc-slide-empty">${ICONS.document}<p>Image introuvable : ${slide.src}</p></div>`;
    }, { once: true });
  } else if(slide.type === "placeholder"){
    slidesEl.innerHTML = `<div class="doc-slide-empty">${ICONS.document}<p>Aperçu à venir</p></div>`;
  } else {
    slidesEl.innerHTML = `
      <div class="doc-slide-locked">
        ${ICONS.lock}
        <p>Le reste de ce document est confidentiel.</p>
        <a class="btn btn-primary" href="${docWaLink(currentDocProject)}" target="_blank" rel="noopener">Contacter pour consulter</a>
      </div>`;
  }
  document.getElementById("docThumbs").innerHTML = slides.map((sl, i) => {
    const inner = sl.type === "image"
      ? `<img src="${sl.src}" alt="Page ${i + 1}" decoding="async">`
      : (sl.type === "locked" ? ICONS.lock : ICONS.document);
    return `<button type="button" class="doc-thumb ${sl.type === "locked" ? "doc-thumb-lock" : ""} ${i === currentDocIndex ? "active" : ""}" data-dot="${i}" aria-label="${sl.type === "locked" ? "Pages suivantes (confidentielles)" : "Page " + (i + 1)}">${inner}</button>`;
  }).join("");
  document.getElementById("docDots").innerHTML = slides.map((_, i) =>
    `<span class="doc-dot ${i === currentDocIndex ? "active" : ""}" data-dot="${i}"></span>`
  ).join("");
  document.getElementById("docPrev").disabled = currentDocIndex === 0;
  document.getElementById("docNext").disabled = currentDocIndex === slides.length - 1;
  if(isFullOpen()) renderFull();
}

// ---- lecture en plein écran (mêmes pages que l'aperçu, limite MAX_PREVIEW_PAGES inchangée) ----
function isFullOpen(){
  return document.getElementById("docFull").getAttribute("aria-hidden") === "false";
}

function renderFull(){
  const slides = buildDocSlides(currentDocProject);
  const slide = slides[currentDocIndex];
  const stage = document.getElementById("docFullStage");
  if(slide.type === "image"){
    stage.innerHTML = `<img src="${slide.src}" alt="${currentDocProject.title} — page ${currentDocIndex + 1}" decoding="async">`;
  } else if(slide.type === "placeholder"){
    stage.innerHTML = `<div class="doc-slide-empty">${ICONS.document}<p>Aperçu à venir</p></div>`;
  } else {
    stage.innerHTML = `
      <div class="doc-slide-locked">
        ${ICONS.lock}
        <p>Le reste de ce document est confidentiel.</p>
        <a class="btn btn-primary" href="${docWaLink(currentDocProject)}" target="_blank" rel="noopener">Contacter pour consulter</a>
      </div>`;
  }
  const total = slides.filter(sl => sl.type === "image").length;
  document.getElementById("docFullCounter").textContent =
    slide.type === "locked" ? "Pages suivantes · sur demande" : `${currentDocProject.title} — Page ${currentDocIndex + 1} / ${total}`;
  document.getElementById("docFullPrev").disabled = currentDocIndex === 0;
  document.getElementById("docFullNext").disabled = currentDocIndex === slides.length - 1;
}

function openFull(){
  renderFull();
  document.getElementById("docFull").setAttribute("aria-hidden", "false");
}
function closeFull(){
  document.getElementById("docFull").setAttribute("aria-hidden", "true");
}

function goDoc(delta){
  const slides = buildDocSlides(currentDocProject);
  const next = currentDocIndex + delta;
  if(next < 0 || next > slides.length - 1) return;
  currentDocIndex = next;
  renderDocSlide();
}

function openDocModal(idx){
  currentDocProject = PROJECTS[idx];
  currentDocIndex = 0;
  document.getElementById("docModalTitle").textContent = currentDocProject.title;
  document.getElementById("docModalBadge").textContent = currentDocProject.category || "Document";
  buildDocSlides(currentDocProject).forEach(sl => { if(sl.type === "image") new Image().src = sl.src; });
  renderDocSlide();
  document.getElementById("docModal").setAttribute("aria-hidden", "false");
  document.body.classList.add("doc-modal-open");
}
function closeDocModal(){
  closeFull();
  document.getElementById("docModal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("doc-modal-open");
}

function initDocModal(){
  if(projectsGrid){
    projectsGrid.addEventListener("click", (e) => {
      const demoBtn = e.target.closest("[data-demo-open]");
      if(demoBtn){ openDashboardDemo(PROJECTS[Number(demoBtn.dataset.demoOpen)]); return; }
      const btn = e.target.closest("[data-doc-open]");
      if(!btn) return;
      openDocModal(Number(btn.dataset.docOpen));
    });
  }
  const docModal = document.getElementById("docModal");
  if(!docModal) return;
  document.getElementById("docModalClose").addEventListener("click", closeDocModal);
  document.getElementById("docModalBackdrop").addEventListener("click", closeDocModal);
  document.addEventListener("keydown", e => {
    const modalOpen = document.getElementById("docModal").getAttribute("aria-hidden") === "false";
    if(!modalOpen) return;
    if(e.key === "Escape"){ isFullOpen() ? closeFull() : closeDocModal(); }
    else if(e.key === "ArrowLeft") goDoc(-1);
    else if(e.key === "ArrowRight") goDoc(1);
  });
  document.getElementById("docPrev").addEventListener("click", () => goDoc(-1));
  document.getElementById("docNext").addEventListener("click", () => goDoc(1));
  document.getElementById("docSlides").addEventListener("click", (e) => {
    if(e.target.closest("[data-expand]") || e.target.closest("img")) openFull();
  });
  document.getElementById("docFullClose").addEventListener("click", closeFull);
  document.getElementById("docFullPrev").addEventListener("click", () => goDoc(-1));
  document.getElementById("docFullNext").addEventListener("click", () => goDoc(1));
  document.getElementById("docFull").addEventListener("click", (e) => {
    if(e.target.id === "docFull" || e.target.id === "docFullStage") closeFull();
  });
  ["docDots", "docThumbs"].forEach(id => {
    document.getElementById(id).addEventListener("click", (e) => {
      const dot = e.target.closest("[data-dot]");
      if(!dot) return;
      currentDocIndex = Number(dot.dataset.dot);
      renderDocSlide();
    });
  });
}

export function initProjects(){
  projectsGrid = document.getElementById("projectsGrid");
  renderProjects("all");
  initFilters();
  initDocModal();
}
