// Section Rôles / Casquettes
// Design inspiré de martketing.fr :
// - Chaque rôle = une ligne pleine largeur avec grande photo et texte
// - Vraies photos de conférence (pas les affiches)
// - Hover : photo se dévoile, zoom doux, titre change de couleur

const ROLES = [
  {
    label: "Rôle 01",
    title: "Optimiseur de Processus",
    desc: "Je diagnostique, restructure et automatise les opérations pour éliminer les frictions et maximiser la performance.",
    tags: ["Process Design", "Lean Management", "Automatisation", "Amélioration continue"],
    img: "assets/img/photo.jpg",
    event: "Portrait",
    reverse: false,
  },
  {
    label: "Rôle 02",
    title: "Speaker & Formateur Tech",
    desc: "J'anime des conférences, masterclasses et ateliers sur le management de projet, l'IA et la performance opérationnelle.",
    tags: ["African Product Keynote", "ESCEN", "Facilitation", "Pédagogie"],
    img: "assets/events/Edem Cyrile.jpg",
    event: "African Product Keynote",
    reverse: true,
  },
  {
    label: "Rôle 03",
    title: "Keynote Speaker Panafricain",
    desc: "J'interviens sur des scènes panafricaines pour partager des stratégies concrètes sur la transformation digitale et le leadership.",
    tags: ["Africa Women Tech Festival", "Keynote", "Leadership", "Transformation digitale"],
    img: "assets/events/WhatsApp Image 2025-05-06 à 19.24.22_fb286c4a.jpg",
    event: "Africa Women Tech Festival",
    reverse: false,
  },
  {
    label: "Rôle 04",
    title: "Manager & Chef de Projet",
    desc: "Je pilote des équipes pluridisciplinaires, structure les roadmaps et aligne l'exécution sur les objectifs de performance.",
    tags: ["Les Pros de la Tech", "Roadmap", "KPIs", "Management d'équipes"],
    img: "assets/events/Tech MeetUP- Edition 5 - Edem Cyrille SOSSOUVI.jpg",
    event: "Les Pros de la Tech",
    reverse: true,
  },
  {
    label: "Rôle 05",
    title: "Paneliste & Consultant",
    desc: "Je partage mon expertise lors de panels sur le bien-être en tech, la carrière dans le numérique et la performance professionnelle.",
    tags: ["ACAN", "Conseil", "Mental Health Tech", "Expertise"],
    img: "assets/events/Pannel ACAN - SEC Pro.jpeg",
    event: "Académie Numérique (ACAN)",
    reverse: false,
  },
];

export function initRoles(){
  const section = document.getElementById("roles");
  if(!section) return;

  const grid = section.querySelector(".roles-grid");
  const counter = section.querySelector(".roles-counter");
  if(!grid) return;

  grid.innerHTML = ROLES.map((r, i) => `
    <div class="role-item${r.reverse ? " reverse" : ""}" data-role="${i}" data-reveal>
      <div class="role-img-wrap">
        <img src="${r.img}" alt="${r.title}" loading="lazy">
        <div class="role-img-overlay"></div>
        <span class="role-event-badge">${r.event}</span>
        <span class="role-num">${String(i+1).padStart(2,"0")}</span>
      </div>
      <div class="role-body">
        <span class="role-label">${r.label}</span>
        <h3 class="role-title">${r.title}</h3>
        <p class="role-desc">${r.desc}</p>
        <div class="role-tags">${r.tags.map(t => `<span class="role-tag">${t}</span>`).join("")}</div>
      </div>
    </div>
  `).join("");

  // Compteur de rôles survolés
  const seen = new Set();
  grid.addEventListener("mouseenter", e => {
    const item = e.target.closest("[data-role]");
    if(!item) return;
    seen.add(item.dataset.role);
    if(counter) counter.innerHTML = `<span>${seen.size}</span> / ${ROLES.length} rôles explorés`;
    grid.querySelectorAll(".role-item").forEach(el => el.classList.remove("active"));
    item.classList.add("active");
  }, true);

  grid.addEventListener("mouseleave", e => {
    const item = e.target.closest("[data-role]");
    if(item && !grid.contains(e.relatedTarget)){
      grid.querySelectorAll(".role-item").forEach(el => el.classList.remove("active"));
    }
  }, true);
}
