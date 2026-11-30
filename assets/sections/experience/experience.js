// Timeline d'expérience — bilingue FR/EN
import { TIMELINE } from "./experience.data.js";
import { currentLang } from "../../core/i18n.js";

const TL_PREVIEW_COUNT = 3;

const UI = {
  fr: { achievements:"Réalisations clés", skills:"Compétences mobilisées",
        more:(n)=>`Voir plus (${n} autre${n>1?"s":""})`, less:"Voir moins" },
  en: { achievements:"Key achievements",  skills:"Skills used",
        more:(n)=>`Show more (${n} more)`, less:"Show less" },
};

function renderBullet(b){
  return b && b.markets
    ? `<li class="tl-markets">${b.markets.join(", ")}</li>`
    : `<li>${b}</li>`;
}

function render(lang){
  const timelineEl = document.getElementById("timeline");
  if(!timelineEl) return;
  const ui = UI[lang]||UI.fr;

  timelineEl.innerHTML = TIMELINE.map((t,i)=>{
    const visible = t.bullets.slice(0, TL_PREVIEW_COUNT);
    const hidden  = t.bullets.slice(TL_PREVIEW_COUNT);
    const moreLabel = ui.more(hidden.length);
    return `
    <div class="tl-item ${i%2?"orange":""}" data-reveal>
      <span class="tl-dot"></span>
      <div class="tl-card">
        <div class="tl-top">
          <span class="tl-badge">${t.badge}</span>
          <span class="tl-period">${t.period}</span>
        </div>
        <span class="tl-role">${t.role}</span>
        <div class="tl-org">${t.org}</div>
        <p class="tl-intro">${t.intro}</p>
        <p class="tl-subhead">${ui.achievements}</p>
        <ul class="tl-list">${visible.map(renderBullet).join("")}</ul>
        ${hidden.length ? `
          <ul class="tl-list tl-list-more">${hidden.map(renderBullet).join("")}</ul>
          <button class="tl-toggle" type="button"
            data-more="${moreLabel}" data-less="${ui.less}">
            <span class="tl-toggle-label">${moreLabel}</span>
            <svg class="ic-chev" viewBox="0 0 24 24"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>
          </button>` : ""}
        ${t.skills?.length ? `
          <p class="tl-subhead">${ui.skills}</p>
          <div class="tl-skills">${t.skills.map(s=>`<span class="chip">${s}</span>`).join("")}</div>` : ""}
      </div>
    </div>`;
  }).join("");

  timelineEl.addEventListener("click", (e)=>{
    const btn = e.target.closest(".tl-toggle");
    if(!btn) return;
    const card  = btn.closest(".tl-card");
    const label = btn.querySelector(".tl-toggle-label");
    const expanded = card.classList.toggle("expanded");
    label.textContent = expanded ? btn.dataset.less : btn.dataset.more;
  }, { once:true });
}

export function initExperience(){
  render(currentLang);
  window.addEventListener("langchange", ({ detail:{lang} })=>render(lang));
}
