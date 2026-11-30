// Section Stats / Impact — cercle orbital avec légende centrale au hover
import { ICONS } from "../../core/icons.js";
import { STATS } from "./stats.data.js";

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
function renderOrbit(container){
  const N      = STATS.length;
  const radius = Math.min(260, container.clientWidth * 0.44) || 240;

  let activeIdx = 0;

  const wrap = document.createElement("div");
  wrap.className = "stats-orbit-wrap";
  wrap.innerHTML = `
    <div class="stats-orbit-ring" id="orbitRing"></div>
    <div class="stats-center" id="statsCenter">
      <div class="stats-center-num" data-count="${STATS[0].num}" id="statsCenterNum">${STATS[0].num}</div>
      <div class="stats-center-label" id="statsCenterLabel">${STATS[0].label}</div>
      <div class="stats-center-hint">SURVOLEZ UN CHIFFRE</div>
    </div>`;
  container.appendChild(wrap);

  const ring      = wrap.querySelector("#orbitRing");
  const centerNum = wrap.querySelector("#statsCenterNum");
  const centerLbl = wrap.querySelector("#statsCenterLabel");

  // Placer les bulles sur le cercle
  STATS.forEach((s, i) => {
    const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
    const x     = 50 + (radius / (wrap.clientWidth  || 560)) * 50 * Math.cos(angle);
    const y     = 50 + (radius / (wrap.clientHeight || 560)) * 50 * Math.sin(angle);

    const bubble = document.createElement("div");
    bubble.className = "orbit-bubble";
    bubble.style.left = x + "%";
    bubble.style.top  = y + "%";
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

  // Compter les nombres au scroll
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      wrap.querySelectorAll("[data-count]").forEach(el => animateCount(el));
      animateCount(centerNum);
      countIO.unobserve(wrap);
    });
  }, { threshold: 0.3 });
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

  // En-tête
  const inner = section.querySelector(".section-inner");
  if(!inner) return;

  inner.innerHTML = `
    <div class="stats-header" data-reveal>
      <h2>Des résultats <span class="grad-text">mesurés, pas promis</span></h2>
      <p>Chaque chiffre vient d'une mission réelle. Survolez-le pour voir son contexte.</p>
    </div>
    <div id="statsContainer"></div>`;

  const container = document.getElementById("statsContainer");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canOrbit     = window.matchMedia("(min-width:900px)").matches && !reduceMotion;

  if(canOrbit) renderOrbit(container);
  else         renderStatic(container);
}
