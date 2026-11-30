// Section Stats / Impact — cercle orbital avec légende centrale au hover — bilingue
import { ICONS } from "../../core/icons.js";
import { STATS } from "./stats.data.js";
import { currentLang } from "../../core/i18n.js";
import { T } from "../../core/translations.js";

function iconForStat(s){
  const num   = s.num.toLowerCase();
  const label = s.label.toLowerCase();
  if(num.includes("%"))                                                       return ICONS.percent;
  if(label.includes("marché") || label.includes("pays"))                     return ICONS.globe;
  if(label.includes("fcfa") || label.includes("gmv") || label.includes("bonus")) return ICONS.coins;
  if(label.includes("incident"))                                              return ICONS.shield;
  if(label.includes("temps"))                                                 return ICONS.clock;
  if(label.includes("département"))                                           return ICONS.building;
  if(label.includes("coursier") || label.includes("utilisateur") ||
     label.includes("profil")   || label.includes("client") ||
     label.includes("collaborateur"))                                         return ICONS.people;
  return ICONS.target;
}

function animateCount(el){
  const raw   = el.dataset.count;
  const match = raw.match(/-?[\d.]+/);
  if(!match){ el.textContent = raw; return; }
  const target = parseFloat(match[0]);
  const idx    = raw.indexOf(match[0]);
  const prefix = raw.slice(0, idx);
  const suffix = raw.slice(idx + match[0].length);
  let cur = 0;
  const dur   = 1200;
  const start = performance.now();
  function tick(now){
    const p = Math.min(1, (now - start) / dur);
    cur = target * (1 - Math.pow(1 - p, 3));
    el.textContent = prefix + (target % 1 === 0 ? Math.round(cur) : cur.toFixed(1)) + suffix;
    if(p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ── Rendu orbital ── */
function renderOrbit(container, hint){
  hint = hint || "SURVOLEZ UN CHIFFRE";
  const N = STATS.length;

  const wrap = document.createElement("div");
  wrap.className = "stats-orbit-wrap";
  wrap.innerHTML = `
    <div class="stats-orbit-ring" id="orbitRing"></div>
    <div class="stats-center" id="statsCenter">
      <div class="stats-center-num" data-count="${STATS[0].num}" id="statsCenterNum">${STATS[0].num}</div>
      <div class="stats-center-label" id="statsCenterLabel">${STATS[0].label}</div>
      <div class="stats-center-hint">${hint}</div>
    </div>`;
  container.appendChild(wrap);

  const ring      = wrap.querySelector("#orbitRing");
  const centerNum = wrap.querySelector("#statsCenterNum");
  const centerLbl = wrap.querySelector("#statsCenterLabel");

  // Calcul du rayon APRÈS insertion dans le DOM (taille réelle disponible)
  function getRadius(){
    const size = wrap.clientWidth || 720;
    // Pour 14 bulles de 92px, il faut au moins 2π*r / 14 > 100px → r > 223px
    // On prend le max entre 46% de la largeur et 240px, plafonné à 340px
    return Math.min(340, Math.max(240, size * 0.44));
  }

  function placeBubbles(){
    const r = getRadius();
    const size = wrap.clientWidth || 720;
    ring.querySelectorAll(".orbit-bubble").forEach((bubble, i) => {
      const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
      const cx = size / 2 + r * Math.cos(angle);
      const cy = (wrap.clientHeight || size) / 2 + r * Math.sin(angle);
      // Utiliser px plutôt que % pour éviter les distorsions sur rectangle non carré
      bubble.style.left = cx + "px";
      bubble.style.top  = cy + "px";
    });
  }

  // Créer les bulles d'abord
  STATS.forEach((s, i) => {
    const bubble = document.createElement("div");
    bubble.className = "orbit-bubble";
    bubble.setAttribute("tabindex", "0");
    bubble.setAttribute("aria-label", s.num + " — " + s.label);
    bubble.innerHTML = `
      <div class="orbit-bubble-inner">
        <div class="orbit-bubble-icon">${iconForStat(s)}</div>
        <span class="orbit-bubble-num" data-count="${s.num}">${s.num}</span>
      </div>`;

    function activate(){
      wrap.classList.add("orbit-paused");
      wrap.querySelectorAll(".orbit-bubble").forEach(b => b.classList.remove("active"));
      bubble.classList.add("active");
      centerNum.dataset.count = s.num;
      centerNum.textContent   = s.num;
      centerLbl.textContent   = s.label;
      animateCount(centerNum);
    }
    function deactivate(){
      bubble.classList.remove("active");
      wrap.classList.remove("orbit-paused");
    }
    bubble.addEventListener("mouseenter", activate);
    bubble.addEventListener("mouseleave", deactivate);
    bubble.addEventListener("focus",      activate);
    bubble.addEventListener("blur",       deactivate);
    ring.appendChild(bubble);
  });

  // Placer après insertion (taille connue)
  requestAnimationFrame(() => {
    placeBubbles();
    // Ajuster la hauteur du wrap selon le rayon réel + une bulle
    const r = getRadius();
    wrap.style.height = (r * 2 + 120) + "px";
  });

  // Replacer au resize
  window.addEventListener("resize", () => {
    placeBubbles();
    const r = getRadius();
    wrap.style.height = (r * 2 + 120) + "px";
  }, { passive: true });

  // Compteurs au scroll
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      wrap.querySelectorAll("[data-count]").forEach(el => animateCount(el));
      animateCount(centerNum);
      countIO.unobserve(wrap);
    });
  }, { threshold: 0.2 });
  countIO.observe(wrap);
}

/* ── Grille statique (fallback) ── */
function renderStatic(container){
  const grid = document.createElement("div");
  grid.className = "stats-grid-static";
  grid.innerHTML = STATS.map(s => `
    <div class="stat-card-static" data-reveal>
      <div class="stat-card-static-icon">${iconForStat(s)}</div>
      <div class="stat-card-static-num" data-count="${s.num}">${s.num}</div>
      <div class="stat-card-static-label">${s.label}</div>
    </div>`).join("");
  container.appendChild(grid);

  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      grid.querySelectorAll("[data-count]").forEach(el => animateCount(el));
      countIO.unobserve(grid);
    });
  }, { threshold: 0.2 });
  countIO.observe(grid);
}

export function initStats(){
  const section = document.getElementById("stats");
  if(!section) return;

  function render(lang){
    const t = T[lang]||T.fr;
    const inner = section.querySelector(".section-inner");
    if(!inner) return;
    inner.innerHTML = `
      <div class="stats-header" data-reveal>
        <h2>${t["stats-h2"]}</h2>
        <p>${t["stats-sub"]}</p>
      </div>
      <div id="statsContainer"></div>`;
    const container = document.getElementById("statsContainer");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canOrbit     = window.matchMedia("(min-width:900px)").matches && !reduceMotion;
    if(canOrbit) renderOrbit(container, t["stats-hint"]||"SURVOLEZ UN CHIFFRE");
    else         renderStatic(container);
  }

  render(currentLang);
  window.addEventListener("langchange",({ detail:{lang} })=>render(lang));
}
