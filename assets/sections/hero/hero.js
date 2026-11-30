// Hero : scroll cue, typewriter bilingue, colonnes de tags défilantes.
import { currentLang } from "../../core/i18n.js";
import { T } from "../../core/translations.js";

const TYPEWRITER_PHRASES = {
  fr: ["Optimiseur de Processus","Responsable Opérations","Data & Performance","Management d'Équipes"],
  en: ["Process Optimizer","Operations Manager","Data & Performance","Team Management"],
};

function shuffled(arr){
  const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]; } return a;
}

function buildTagCols(lang){
  const container = document.querySelector(".hero-tags");
  if(!container) return;
  container.innerHTML = "";
  const tags = T[lang]?.bandeau || T.fr.bandeau;
  for(let c=0;c<4;c++){
    const col = document.createElement("div");
    col.className = "hero-tags-col";
    const pool = shuffled(tags);
    [...pool,...pool].forEach(tag=>{
      const chip = document.createElement("span");
      chip.className = "hero-tag-chip";
      chip.textContent = tag;
      col.appendChild(chip);
    });
    container.appendChild(col);
  }
}

let phraseIdx=0, charIdx=0, deleting=false, pauseTicks=0;
let twEl=null;

function initTypewriter(){
  const roleLine = document.querySelector(".role-line");
  if(!roleLine || twEl) return;
  twEl = document.createElement("span");
  twEl.className = "tw-phrase";
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.setAttribute("aria-hidden","true");
  const dotIdx = roleLine.innerHTML.indexOf('<span class="dot">');
  if(dotIdx === -1){
    roleLine.innerHTML = "";
    roleLine.appendChild(twEl); roleLine.appendChild(cursor);
  } else {
    roleLine.innerHTML = roleLine.innerHTML.slice(dotIdx);
    roleLine.prepend(cursor); roleLine.prepend(twEl);
  }
  tick();
}

function tick(){
  const lang = currentLang;
  const phrases = TYPEWRITER_PHRASES[lang] || TYPEWRITER_PHRASES.fr;
  const phrase = phrases[phraseIdx % phrases.length];
  if(!twEl) return;
  if(!deleting && pauseTicks===0){
    charIdx++; twEl.textContent = phrase.slice(0,charIdx);
    if(charIdx===phrase.length){ pauseTicks=38; deleting=true; }
  } else if(deleting && pauseTicks===0){
    charIdx--; twEl.textContent = phrase.slice(0,charIdx);
    if(charIdx===0){ deleting=false; phraseIdx=(phraseIdx+1)%phrases.length; pauseTicks=12; }
  } else { pauseTicks--; }
  setTimeout(tick, deleting?42:68);
}

export function initHero(){
  const scrollCue = document.getElementById("scrollCue");
  scrollCue?.addEventListener("click", () => {
    document.getElementById("profil")?.scrollIntoView({ behavior:"smooth" });
  });
  buildTagCols(currentLang);
  initTypewriter();
  window.addEventListener("langchange", ({ detail:{ lang } }) => buildTagCols(lang));
}
