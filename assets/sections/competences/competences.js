// Compétences — liste numérotée gauche + panneau détail droit — bilingue FR/EN
import { SKILLS } from "./competences.data.js";
import { currentLang } from "../../core/i18n.js";

const DOMAIN_META = {
  fr: [
    { phrase:"Je fais grandir les équipes et je prépare la relève.",                                       stat:"3 → 5",  statCtx:"collaborateurs : département Télémarketing structuré et développé (Yango Côte d'Ivoire)" },
    { phrase:"Je pilote les activités en temps réel et maximise l'exécution.",                             stat:"850",    statCtx:"coursiers pilotés simultanément dans le dispositif d'activation Yango (17 mois)" },
    { phrase:"Je cartographie, standardise et améliore en continu.",                                       stat:"60%",    statCtx:"de temps de reporting économisé grâce à l'automatisation des processus (MC Impact)" },
    { phrase:"Je transforme les données brutes en décisions actionnables.",                                stat:"930M",   statCtx:"FCFA de GMV soutenu et tracé grâce aux tableaux de bord conçus (Yango)" },
    { phrase:"Je place l'expérience client au cœur de chaque processus.",                                  stat:"92%",    statCtx:"de satisfaction client maintenue sur le périmètre VTC (Bolt)" },
    { phrase:"Je génère de la croissance à travers des systèmes commerciaux structurés.",                  stat:"120%",   statCtx:"de l'objectif de conversion dépassé lors du déploiement (Bolt Expansion)" },
    { phrase:"Je garantis la conformité sans ralentir les opérations.",                                    stat:"8K+",    statCtx:"profils chauffeurs validés sur 20 marchés internationaux (Bolt)" },
    { phrase:"J'intègre l'IA dans les flux opérationnels pour multiplier la performance.",                 stat:"-45%",   statCtx:"d'incidents critiques réduits grâce aux process automatisés (Bolt Safety)" },
  ],
  en: [
    { phrase:"I grow teams and prepare the next generation of leaders.",                                   stat:"3 → 5",  statCtx:"team members: Telemarketing department structured and scaled (Yango Côte d'Ivoire)" },
    { phrase:"I steer activities in real time and maximize execution.",                                    stat:"850",    statCtx:"couriers managed simultaneously in the Yango activation program (17 months)" },
    { phrase:"I map, standardize and improve continuously.",                                               stat:"60%",    statCtx:"reporting time saved through process automation (MC Impact)" },
    { phrase:"I turn raw data into actionable decisions.",                                                 stat:"930M",   statCtx:"FCFA GMV supported and tracked through custom dashboards (Yango)" },
    { phrase:"I put client experience at the heart of every process.",                                     stat:"92%",    statCtx:"client satisfaction maintained on the VTC scope (Bolt)" },
    { phrase:"I drive growth through structured commercial systems.",                                      stat:"120%",   statCtx:"of conversion target exceeded during deployment (Bolt Expansion)" },
    { phrase:"I ensure compliance without slowing down operations.",                                       stat:"8K+",    statCtx:"driver profiles validated across 20 international markets (Bolt)" },
    { phrase:"I embed AI into operational workflows to multiply performance.",                             stat:"-45%",   statCtx:"critical incidents reduced through automated processes (Bolt Safety)" },
  ],
};

const UI = {
  fr: { domain:"Domaine", timer:4500 },
  en: { domain:"Domain",  timer:4500 },
};

let currentIdx=0, timerInterval=null, timerProgress=0, paused=false;
let listEl=null, panelEl=null, timerBarEl=null;

function renderPanel(idx, lang){
  const s = SKILLS[idx];
  const m = (DOMAIN_META[lang]||DOMAIN_META.fr)[idx] || {};
  const ui = UI[lang]||UI.fr;
  panelEl.innerHTML = `
    <span class="skill-panel-domain">${ui.domain} ${String(idx+1).padStart(2,"0")} / ${String(SKILLS.length).padStart(2,"0")}</span>
    <h3 class="skill-panel-title">${s.title}</h3>
    <p class="skill-panel-phrase">${m.phrase||""}</p>
    ${m.stat ? `<div class="skill-panel-stat"><span class="skill-panel-stat-num">${m.stat}</span><span>${m.statCtx}</span></div>` : ""}
    <div class="skill-panel-chips">${s.chips.map(c=>`<span class="skill-panel-chip">${c}</span>`).join("")}</div>
    <span class="skill-panel-bg-num">${String(idx+1).padStart(2,"0")}</span>`;
  panelEl.querySelectorAll(".skill-panel-chip").forEach((chip,i)=>{
    setTimeout(()=>chip.classList.add("chip-in"), 60+i*55);
  });
}

function activateRow(idx, lang){
  currentIdx = idx;
  listEl.querySelectorAll(".skill-row").forEach((r,i)=>r.classList.toggle("active",i===idx));
  renderPanel(idx, lang||document.documentElement.getAttribute("lang")||"fr");
  resetTimer();
}

function resetTimer(){ timerProgress=0; if(timerBarEl) timerBarEl.style.width="0%"; }

function startTimer(){
  clearInterval(timerInterval);
  timerInterval = setInterval(()=>{
    if(paused) return;
    timerProgress += (50/4500)*100;
    if(timerBarEl) timerBarEl.style.width=Math.min(timerProgress,100)+"%";
    if(timerProgress>=100){
      const lang = document.documentElement.getAttribute("lang")||"fr";
      activateRow((currentIdx+1)%SKILLS.length, lang);
    }
  }, 50);
}

function buildList(){
  listEl.innerHTML = SKILLS.map((s,i)=>`
    <div class="skill-row${i===0?" active":""}" data-skill="${i}" tabindex="0" role="button" aria-pressed="${i===0}">
      <span class="skill-row-num">${String(i+1).padStart(2,"0")}</span>
      <span class="skill-row-title">${s.title}</span>
      <span class="skill-row-count">${s.chips.length}</span>
      <span class="skill-row-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg></span>
    </div>`).join("");
}

export function initCompetences(){
  const section = document.getElementById("competences");
  if(!section) return;
  const grid = section.querySelector("#skillsGrid");
  if(!grid) return;

  grid.innerHTML = `
    <div class="competences-wrap">
      <div>
        <div class="skills-list" id="skillsList"></div>
        <div class="skills-timer"><div class="skills-timer-bar" id="skillsTimerBar"></div></div>
      </div>
      <div class="skill-panel" id="skillPanel"></div>
    </div>`;

  listEl    = document.getElementById("skillsList");
  panelEl   = document.getElementById("skillPanel");
  timerBarEl = document.getElementById("skillsTimerBar");

  buildList();
  renderPanel(0, currentLang);

  listEl.addEventListener("click", e=>{
    const row = e.target.closest("[data-skill]");
    if(!row) return;
    activateRow(Number(row.dataset.skill), document.documentElement.getAttribute("lang")||"fr");
  });
  listEl.addEventListener("keydown", e=>{
    const lang = document.documentElement.getAttribute("lang")||"fr";
    if(e.key==="ArrowDown") activateRow((currentIdx+1)%SKILLS.length, lang);
    if(e.key==="ArrowUp")   activateRow((currentIdx-1+SKILLS.length)%SKILLS.length, lang);
  });
  panelEl.addEventListener("mouseenter",()=>{ paused=true; });
  panelEl.addEventListener("mouseleave",()=>{ paused=false; });
  listEl.addEventListener("mouseenter", ()=>{ paused=true; });
  listEl.addEventListener("mouseleave", ()=>{ paused=false; });

  startTimer();

  // Re-render panneau lors du changement de langue (la liste reste, seul le panneau change)
  window.addEventListener("langchange", ({ detail:{lang} })=>{
    renderPanel(currentIdx, lang);
  });
}
