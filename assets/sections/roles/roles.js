// Section Rôles / Casquettes — bilingue FR / EN
import { currentLang } from "../../core/i18n.js";

const ROLES = {
  fr: [
    { label:"Rôle 01", title:"Optimiseur de Processus",        desc:"Je diagnostique, restructure et automatise les opérations pour éliminer les frictions et maximiser la performance.",                                                               tags:["Process Design","Lean Management","Automatisation","Amélioration continue"], img:"assets/img/photo.jpg",                                                                             event:"Portrait",                    reverse:false },
    { label:"Rôle 02", title:"Speaker & Formateur Tech",       desc:"J'anime des conférences, masterclasses et ateliers sur le management de projet, l'IA et la performance opérationnelle.",                                                               tags:["African Product Keynote","ESCEN","Facilitation","Pédagogie"],                img:"assets/events/Edem Cyrile.jpg",                                                                   event:"African Product Keynote",     reverse:true  },
    { label:"Rôle 03", title:"Keynote Speaker Panafricain",    desc:"J'interviens sur des scènes panafricaines pour partager des stratégies concrètes sur la transformation digitale et le leadership.",                                                     tags:["Africa Women Tech Festival","Keynote","Leadership","Transformation digitale"], img:"assets/events/WhatsApp Image 2025-05-06 à 19.24.22_fb286c4a.jpg",                                event:"Africa Women Tech Festival",  reverse:false },
    { label:"Rôle 04", title:"Manager & Chef de Projet",       desc:"Je pilote des équipes pluridisciplinaires, structure les roadmaps et aligne l'exécution sur les objectifs de performance.",                                                             tags:["Les Pros de la Tech","Roadmap","KPIs","Management d'équipes"],               img:"assets/events/Edem Cyrille 2.jpg",                                                                event:"African Product Keynote",     reverse:true  },
    { label:"Rôle 05", title:"Paneliste & Consultant",         desc:"Je partage mon expertise lors de panels sur le bien-être en tech, la carrière dans le numérique et la performance professionnelle.",                                                     tags:["ACAN","Conseil","Mental Health Tech","Expertise"],                           img:"assets/events/Pannel ACAN - SEC Pro.jpeg",                                                        event:"Académie Numérique (ACAN)",   reverse:false },
  ],
  en: [
    { label:"Role 01", title:"Process Optimizer",              desc:"I diagnose, restructure and automate operations to eliminate friction and maximize performance.",                                                                                        tags:["Process Design","Lean Management","Automation","Continuous Improvement"],    img:"assets/img/photo.jpg",                                                                             event:"Portrait",                    reverse:false },
    { label:"Role 02", title:"Tech Speaker & Trainer",         desc:"I lead conferences, masterclasses and workshops on project management, AI and operational performance.",                                                                                tags:["African Product Keynote","ESCEN","Facilitation","Education"],                img:"assets/events/Edem Cyrile.jpg",                                                                   event:"African Product Keynote",     reverse:true  },
    { label:"Role 03", title:"Pan-African Keynote Speaker",    desc:"I speak on pan-African stages sharing concrete strategies on digital transformation and leadership.",                                                                                   tags:["Africa Women Tech Festival","Keynote","Leadership","Digital Transformation"], img:"assets/events/WhatsApp Image 2025-05-06 à 19.24.22_fb286c4a.jpg",                                event:"Africa Women Tech Festival",  reverse:false },
    { label:"Role 04", title:"Manager & Project Leader",       desc:"I lead cross-functional teams, structure roadmaps and align execution with performance objectives.",                                                                                    tags:["Les Pros de la Tech","Roadmap","KPIs","Team Management"],                    img:"assets/events/Edem Cyrille 2.jpg",                                                                event:"African Product Keynote",     reverse:true  },
    { label:"Role 05", title:"Panelist & Consultant",          desc:"I share my expertise on panels covering well-being in tech, digital careers and professional performance.",                                                                             tags:["ACAN","Consulting","Mental Health Tech","Expertise"],                        img:"assets/events/Pannel ACAN - SEC Pro.jpeg",                                                        event:"Digital Academy (ACAN)",      reverse:false },
  ],
};

const COUNTER_TEXT = { fr:"/ 5 rôles explorés", en:"/ 5 roles explored" };

let grid = null, counter = null, seen = new Set();

function render(lang){
  if(!grid) return;
  seen = new Set();
  if(counter) counter.innerHTML = `<span>0</span> ${COUNTER_TEXT[lang]}`;
  grid.innerHTML = ROLES[lang].map((r,i) => `
    <div class="role-item${r.reverse?" reverse":""}" data-role="${i}" data-reveal>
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
        <div class="role-tags">${r.tags.map(t=>`<span class="role-tag">${t}</span>`).join("")}</div>
      </div>
    </div>`).join("");

  // Re-observer pour les animations
  grid.querySelectorAll("[data-reveal]").forEach(el => {
    el.classList.remove("in");
    el.classList.add("in"); // visible si déjà dans le viewport
  });
}

export function initRoles(){
  const section = document.getElementById("roles");
  if(!section) return;
  grid    = section.querySelector(".roles-grid");
  counter = section.querySelector(".roles-counter");
  if(!grid) return;

  render(currentLang);

  grid.addEventListener("mouseenter", e => {
    const item = e.target.closest("[data-role]");
    if(!item) return;
    seen.add(item.dataset.role);
    const lang = document.documentElement.getAttribute("lang") || "fr";
    if(counter) counter.innerHTML = `<span>${seen.size}</span> ${COUNTER_TEXT[lang]}`;
    grid.querySelectorAll(".role-item").forEach(el => el.classList.remove("active"));
    item.classList.add("active");
  }, true);
  grid.addEventListener("mouseleave", e => {
    const item = e.target.closest("[data-role]");
    if(item && !grid.contains(e.relatedTarget))
      grid.querySelectorAll(".role-item").forEach(el => el.classList.remove("active"));
  }, true);

  window.addEventListener("langchange", ({ detail:{lang} }) => render(lang));
}
