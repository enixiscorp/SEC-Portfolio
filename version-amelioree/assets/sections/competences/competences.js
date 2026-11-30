// Section Compétences — v2 « explorateur » qui se déplie.
// - Grand écran : liste des 8 domaines à gauche, panneau à droite. Le panneau se déplie
//   (titre, phrase, preuve chiffrée, puis les compétences apparaissent une à une).
//   Défilement automatique d'un domaine à l'autre tant que la section est visible ;
//   pause au survol ou dès que l'utilisateur choisit un domaine.
// - Mobile : accordéon (un domaine ouvert à la fois), même animation des compétences.
import { SKILLS } from "./competences.data.js";

const AUTO_MS = 5200;

export function initCompetences(){
  const root = document.getElementById("skillsGrid");
  if(!root) return;
  root.className = "skills-explorer";
  root.style.setProperty("--skill-rows", SKILLS.length);

  root.innerHTML = SKILLS.map((s, i) => {
    const n = String(i + 1).padStart(2, "0");
    return `
    <div class="sk-item${i === 0 ? " is-open" : ""}" data-sk="${i}">
      <button class="sk-head" type="button" id="sk-head-${i}" aria-expanded="${i === 0}" aria-controls="sk-body-${i}">
        <span class="sk-num">${n}</span>
        <span class="sk-title">${s.title}</span>
        <span class="sk-count">${s.chips.length}</span>
        <span class="sk-chev" aria-hidden="true"></span>
        <span class="sk-timer" aria-hidden="true"></span>
      </button>
      <div class="sk-body" id="sk-body-${i}" role="region" aria-labelledby="sk-head-${i}">
        <div class="sk-body-inner">
          <div class="sk-panel">
            <span class="sk-panel-num" aria-hidden="true">${n}</span>
            <p class="sk-kicker">Domaine ${n} / ${String(SKILLS.length).padStart(2, "0")}</p>
            <h3 class="sk-panel-title">${s.title}</h3>
            <p class="sk-pitch">${s.pitch}</p>
            <div class="sk-proof">
              <span class="sk-proof-num">${s.proof.num}</span>
              <span class="sk-proof-text">${s.proof.text}</span>
            </div>
            <div class="sk-chips">
              ${s.chips.map((c, k) => `<span class="sk-chip" style="--k:${k}">${c}</span>`).join("")}
            </div>
            <a class="sk-link" href="#experience">Voir ces compétences dans mon parcours <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </div>`;
  }).join("");

  const items = [...root.querySelectorAll(".sk-item")];
  const isDesktop = () => window.matchMedia("(min-width: 900px)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0, timer = null, inView = false, userLocked = false, hovering = false;

  function open(i, { fromUser = false } = {}){
    items.forEach((it, k) => {
      const on = k === i;
      // Sur mobile, un 2e clic sur le domaine ouvert le referme
      const willOpen = on && !(fromUser && !isDesktop() && it.classList.contains("is-open"));
      it.classList.toggle("is-open", willOpen);
      it.querySelector(".sk-head").setAttribute("aria-expanded", String(willOpen));
    });
    // relance l'animation des pastilles
    const panel = items[i].querySelector(".sk-panel");
    panel.classList.remove("play"); void panel.offsetWidth; panel.classList.add("play");
    current = i;
    if(fromUser){ userLocked = true; stop(); }
    else restartTimerBar();
  }

  function restartTimerBar(){
    items.forEach(it => it.classList.remove("timing"));
    if(!canAuto()) return;
    const it = items[current]; void it.offsetWidth; it.classList.add("timing");
  }
  const canAuto = () => isDesktop() && inView && !userLocked && !hovering && !reduce;

  function start(){
    stop();
    if(!canAuto()) return;
    restartTimerBar();
    timer = setInterval(() => open((current + 1) % items.length), AUTO_MS);
  }
  function stop(){
    clearInterval(timer); timer = null;
    items.forEach(it => it.classList.remove("timing"));
  }

  root.addEventListener("click", e => {
    const head = e.target.closest(".sk-head");
    if(!head) return;
    open(+head.closest(".sk-item").dataset.sk, { fromUser: true });
    if(!isDesktop()){
      const it = head.closest(".sk-item");
      setTimeout(() => {
        const r = it.getBoundingClientRect();
        if(r.top < 70) window.scrollBy({ top: r.top - 90, behavior: "smooth" });
      }, 320);
    }
  });
  root.addEventListener("mouseenter", () => { hovering = true; stop(); });
  root.addEventListener("mouseleave", () => { hovering = false; start(); });

  // Flèches haut/bas pour naviguer au clavier entre les domaines
  root.addEventListener("keydown", e => {
    if(!e.target.classList.contains("sk-head")) return;
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if(!d) return;
    e.preventDefault();
    const next = (current + d + items.length) % items.length;
    items[next].querySelector(".sk-head").focus();
    open(next, { fromUser: true });
  });

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if(inView){
      items[current].querySelector(".sk-panel").classList.add("play");
      start();
    } else stop();
  }, { threshold: 0.3 }).observe(root);

  window.addEventListener("resize", () => { if(!isDesktop()) stop(); else start(); }, { passive: true });
}
