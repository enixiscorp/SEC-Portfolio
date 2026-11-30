// Hero : scroll cue, typewriter sur le titre, colonnes de tags défilantes.

const TAGS = [
  "Optimisation des processus","Data & KPIs","Management d'équipes",
  "Lean Management","Transformation digitale","Tableaux de bord",
  "Amélioration continue","Pilotage opérationnel","Conformité & Qualité",
  "Développement commercial","Relation client","Multi-marchés",
  "Analyse de données","Process Design","Performance ops",
  "Gestion du changement","Automatisation","Reporting stratégique",
  "Leadership","Agilité","Systèmes de suivi","Indicateurs clés",
];

const TYPEWRITER_PHRASES = [
  "Optimiseur de Processus",
  "Responsable Opérations",
  "Data & Performance",
  "Management d'Équipes",
];

function shuffled(arr){
  const a = [...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a;
}

function buildTagCols(){
  const container = document.querySelector(".hero-tags");
  if(!container) return;
  const cols = 4;
  for(let c=0;c<cols;c++){
    const col = document.createElement("div");
    col.className = "hero-tags-col";
    // Double le contenu pour le défilement infini
    const pool = shuffled(TAGS);
    const doubled = [...pool, ...pool];
    doubled.forEach(tag=>{
      const chip = document.createElement("span");
      chip.className = "hero-tag-chip";
      chip.textContent = tag;
      col.appendChild(chip);
    });
    container.appendChild(col);
  }
}

function initTypewriter(){
  const roleLine = document.querySelector(".role-line");
  if(!roleLine) return;
  // On garde le contenu original et on insère un span typewriter à la place de la première phrase
  const original = roleLine.innerHTML;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pauseTicks = 0;

  // Crée le span typewriter
  const tw = document.createElement("span");
  tw.className = "tw-phrase";
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.setAttribute("aria-hidden", "true");

  // Remplace la première phrase avant le premier "•"
  const dotIdx = original.indexOf('<span class="dot">');
  if(dotIdx === -1){
    // Si pas de dot, on remplace tout
    roleLine.innerHTML = "";
    roleLine.appendChild(tw);
    roleLine.appendChild(cursor);
  } else {
    roleLine.innerHTML = original.slice(dotIdx);
    roleLine.prepend(cursor);
    roleLine.prepend(tw);
  }

  function tick(){
    const phrase = TYPEWRITER_PHRASES[phraseIdx];
    if(!deleting && pauseTicks === 0){
      charIdx++;
      tw.textContent = phrase.slice(0, charIdx);
      if(charIdx === phrase.length){
        pauseTicks = 38; // pause avant de supprimer
        deleting = true;
      }
    } else if(deleting && pauseTicks === 0){
      charIdx--;
      tw.textContent = phrase.slice(0, charIdx);
      if(charIdx === 0){
        deleting = false;
        phraseIdx = (phraseIdx + 1) % TYPEWRITER_PHRASES.length;
        pauseTicks = 12;
      }
    } else {
      pauseTicks--;
    }
    setTimeout(tick, deleting ? 42 : 68);
  }
  tick();
}

export function initHero(){
  const scrollCue = document.getElementById("scrollCue");
  if(scrollCue){
    scrollCue.addEventListener("click", () => {
      document.getElementById("profil").scrollIntoView({ behavior: "smooth" });
    });
  }
  buildTagCols();
  initTypewriter();
}
