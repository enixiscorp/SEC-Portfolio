// Section Processus — 4 étapes, bilingue FR/EN, animation de gravité (chute + rebond)
import { currentLang } from "../../core/i18n.js";

export const PROCESSUS_FR = {
  tag: "Ma méthode",
  title: "Un processus clair, <span class='grad-text'>du diagnostic à l'impact</span>",
  subtitle: "Chaque mission suit la même rigueur : comprendre avant d'agir, mesurer avant de conclure.",
  steps: [
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
      num: "01", title: "Diagnostic",
      desc: "J'audite les processus existants, identifie les frictions et mappe les flux d'information.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 20h20M6 20V10l6-6 6 6v10"/><path d="M10 20v-5h4v5"/></svg>`,
      num: "02", title: "Conception",
      desc: "Je conçois le système cible : procédures, indicateurs, outils et structure d'équipe alignés.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      num: "03", title: "Déploiement",
      desc: "Je pilote la mise en œuvre, forme les équipes et intègre les outils de suivi en temps réel.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      num: "04", title: "Pilotage",
      desc: "Je mesure, analyse les écarts, ajuste en continu et documente les résultats obtenus.",
    },
  ],
};

export const PROCESSUS_EN = {
  tag: "My method",
  title: "A clear process, <span class='grad-text'>from diagnosis to impact</span>",
  subtitle: "Every engagement follows the same rigor: understand before acting, measure before concluding.",
  steps: [
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
      num: "01", title: "Diagnosis",
      desc: "I audit existing processes, identify friction points and map information flows.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 20h20M6 20V10l6-6 6 6v10"/><path d="M10 20v-5h4v5"/></svg>`,
      num: "02", title: "Design",
      desc: "I design the target system: procedures, KPIs, tools and team structure — all aligned.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      num: "03", title: "Deployment",
      desc: "I lead implementation, train teams and integrate real-time tracking tools.",
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      num: "04", title: "Monitoring",
      desc: "I measure, analyse gaps, adjust continuously and document results achieved.",
    },
  ],
};

// Déclenche l'animation de gravité sur les étapes visibles
function triggerGravity(grid){
  const steps = grid.querySelectorAll(".processus-step");

  // Si la section est déjà dans le viewport → animer immédiatement
  const rect = grid.getBoundingClientRect();
  const inView = rect.top < window.innerHeight * 0.9;

  if(inView){
    animateSteps(steps, grid);
  } else {
    // Sinon attendre qu'elle entre dans le viewport
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(!e.isIntersecting) return;
        animateSteps(steps, grid);
        io.unobserve(grid);
      });
    }, { threshold: 0.2 });
    io.observe(grid);
  }
}

function animateSteps(steps, grid){
  // Ligne de connexion
  setTimeout(() => grid.classList.add("line-in"), 300);
  // Chute + rebond de chaque étape
  steps.forEach((step, i) => {
    setTimeout(() => step.classList.add("step-in"), 50 + i * 130);
  });
}

function renderProcessus(data, animate = false){
  const section = document.getElementById("processus");
  if(!section) return;

  const header = section.querySelector(".processus-header");
  const grid   = section.querySelector(".processus-grid");
  if(!header || !grid) return;

  header.innerHTML = `
    <p class="tag">${data.tag}</p>
    <h2>${data.title}</h2>
    <p>${data.subtitle}</p>`;

  grid.classList.remove("line-in");
  grid.innerHTML = data.steps.map(s => `
    <div class="processus-step">
      <div class="processus-num">
        ${s.icon}
        <span class="processus-step-idx">${s.num}</span>
      </div>
      <h3 class="processus-step-title">${s.title}</h3>
      <p class="processus-step-desc">${s.desc}</p>
    </div>`).join("");

  // Toujours déclencher l'animation (entrée viewport ou changement de langue)
  triggerGravity(grid);
}

export function initProcessus(lang){
  const l = lang || currentLang || "fr";
  renderProcessus(l === "en" ? PROCESSUS_EN : PROCESSUS_FR);

  // Écouter les changements de langue
  window.addEventListener("langchange", ({ detail:{ lang } }) => {
    renderProcessus(lang === "en" ? PROCESSUS_EN : PROCESSUS_FR, true);
  });
}

// Rétrocompat avec main.js qui appelle updateProcessusLang
export function updateProcessusLang(lang){
  renderProcessus(lang === "en" ? PROCESSUS_EN : PROCESSUS_FR, true);
}
