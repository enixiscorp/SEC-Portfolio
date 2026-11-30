// Section cinématique — slider automatique (une photo toutes les 3s)
// + personnage SVG qui se dessine à l'entrée de la section

const FRAMES = [
  {
    img: "assets/img/photo.jpg",
    badge: "Optimiseur de Processus",
    title: "Je transforme des opérations complexes en systèmes pilotés par la donnée",
  },
  {
    img: "assets/events/Edem Cyrile.jpg",
    badge: "Speaker · African Product Keynote",
    title: "Construire des équipes interfonctionnelles à l'ère de l'IA",
  },
  {
    img: "assets/events/Edem Cyrille 2.jpg",
    badge: "Speaker · African Product Keynote",
    title: "Redéfinir le rôle du manager face aux outils génératifs",
  },
  {
    img: "assets/events/WhatsApp Image 2025-05-06 à 19.24.22_fb286c4a.jpg",
    badge: "Keynote · Africa Women Tech Festival",
    title: "La data au cœur des décisions stratégiques",
  },
  {
    img: "assets/events/Tech MeetUP- Edition 5 - Edem Cyrille SOSSOUVI.jpg",
    badge: "Paneliste · Les Pros de la Tech",
    title: "Construis le système, pas juste le projet",
  },
  {
    img: "assets/events/Pannel ACAN - SEC Pro.jpeg",
    badge: "Paneliste · ACAN",
    title: "Leadership, bien-être & performance dans la tech",
  },
];

const CHARACTER_SVG = `
<svg viewBox="0 0 220 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="110" cy="68" rx="38" ry="42" fill="#1a1f35" stroke="#2f9bff" stroke-width="2.5" class="char-stroke"/>
  <ellipse cx="110" cy="70" rx="30" ry="34" fill="#3d2b1f"/>
  <circle cx="99" cy="62" r="4.5" fill="#1a1f35"/>
  <circle cx="121" cy="62" r="4.5" fill="#1a1f35"/>
  <rect x="91" y="57" width="17" height="12" rx="4" stroke="#2f9bff" stroke-width="2.2" fill="none" class="char-stroke"/>
  <rect x="112" y="57" width="17" height="12" rx="4" stroke="#2f9bff" stroke-width="2.2" fill="none" class="char-stroke"/>
  <line x1="108" y1="63" x2="112" y2="63" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <line x1="91" y1="63" x2="86" y2="61" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <line x1="129" y1="63" x2="134" y2="61" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <path d="M101 80 Q110 88 119 80" stroke="#c0956e" stroke-width="2" fill="none" stroke-linecap="round" class="char-stroke"/>
  <rect x="102" y="108" width="16" height="18" rx="4" fill="#3d2b1f"/>
  <path d="M68 240 L76 126 Q110 118 144 126 L152 240 Z" fill="#1a2540" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <path d="M94 126 L110 148 L126 126" fill="#0d1428" stroke="#2f9bff" stroke-width="1.8" class="char-stroke"/>
  <path d="M76 140 Q52 160 44 200 Q46 215 56 218 Q66 220 72 205 L80 175" fill="#1a2540" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <ellipse cx="50" cy="222" rx="11" ry="9" fill="#3d2b1f" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <path d="M18 190 Q18 160 50 148 Q82 160 82 190 Q82 222 50 240 Q18 222 18 190 Z" fill="#0a1428" stroke="#2f9bff" stroke-width="2.5" class="char-stroke"/>
  <path d="M18 190 Q18 160 50 148 Q82 160 82 190 Q82 222 50 240 Q18 222 18 190 Z" fill="url(#shieldGrad)" opacity=".5"/>
  <path d="M36 193 L46 206 L66 182" stroke="#19e37a" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="char-stroke"/>
  <path d="M144 140 Q168 155 172 190 L162 200 Q156 185 148 175" fill="#1a2540" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <ellipse cx="170" cy="204" rx="11" ry="9" fill="#3d2b1f" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <rect x="148" y="174" width="44" height="52" rx="5" fill="#0d1a35" stroke="#2f9bff" stroke-width="2" class="char-stroke"/>
  <rect x="160" y="170" width="20" height="8" rx="3" fill="#2f9bff"/>
  <line x1="156" y1="192" x2="184" y2="192" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <line x1="156" y1="202" x2="184" y2="202" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <line x1="156" y1="212" x2="175" y2="212" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <path d="M154 190 L157 193 L162 186" stroke="#19e37a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="char-stroke"/>
  <path d="M154 200 L157 203 L162 196" stroke="#19e37a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="char-stroke"/>
  <path d="M154 210 L157 213 L162 206" stroke="#2f9bff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="char-stroke"/>
  <rect x="84" y="238" width="22" height="90" rx="8" fill="#0d1428" stroke="#2f9bff" stroke-width="1.8" class="char-stroke"/>
  <rect x="114" y="238" width="22" height="90" rx="8" fill="#0d1428" stroke="#2f9bff" stroke-width="1.8" class="char-stroke"/>
  <ellipse cx="95" cy="332" rx="18" ry="8" fill="#1a1f35" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <ellipse cx="125" cy="332" rx="18" ry="8" fill="#1a1f35" stroke="#2f9bff" stroke-width="1.5" class="char-stroke"/>
  <ellipse cx="110" cy="345" rx="58" ry="8" fill="rgba(0,102,204,0.12)"/>
  <defs>
    <radialGradient id="shieldGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2f9bff" stop-opacity=".6"/>
      <stop offset="100%" stop-color="#0066cc" stop-opacity="0"/>
    </radialGradient>
  </defs>
</svg>`;

const FLOAT_ICONS = [
  { cls:"char-float-1", label:"Objectifs",
    svg:`<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#2f9bff" stroke-width="2"/><circle cx="20" cy="20" r="11" stroke="#2f9bff" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="20" cy="20" r="5" fill="#2f9bff"/><line x1="20" y1="2" x2="20" y2="8" stroke="#2f9bff" stroke-width="2"/></svg>` },
  { cls:"char-float-2", label:"Performance",
    svg:`<svg viewBox="0 0 40 40" fill="none"><rect x="4" y="28" width="6" height="8" rx="2" fill="#19e37a"/><rect x="13" y="20" width="6" height="16" rx="2" fill="#2f9bff"/><rect x="22" y="13" width="6" height="23" rx="2" fill="#19e37a"/><rect x="31" y="6" width="6" height="30" rx="2" fill="#2f9bff"/></svg>` },
  { cls:"char-float-3", label:"Processus",
    svg:`<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="8" stroke="#2f9bff" stroke-width="2.5"/><path d="M20 4 L20 10 M20 30 L20 36 M4 20 L10 20 M30 20 L36 20" stroke="#2f9bff" stroke-width="2.5" stroke-linecap="round"/><path d="M8.7 8.7 L13 13 M27 27 L31.3 31.3 M8.7 31.3 L13 27 M27 13 L31.3 8.7" stroke="#19e37a" stroke-width="2" stroke-linecap="round"/></svg>` },
];

export function initCinematic(){
  const section = document.getElementById("cinematic");
  if(!section) return;

  const sticky = section.querySelector(".cinematic-sticky");
  if(!sticky) return;

  // Injecter les frames
  FRAMES.forEach((f, i) => {
    const frame = document.createElement("div");
    frame.className = "cinematic-frame" + (i===0?" active":"");
    frame.innerHTML = `
      <img src="${f.img}" alt="${f.badge}" loading="${i===0?'eager':'lazy'}">
      <div class="cinematic-content">
        <span class="cinematic-badge">${f.badge}</span>
        <p class="cinematic-title">${f.title}</p>
      </div>`;
    sticky.appendChild(frame);
  });

  // Dots
  const dotsEl = document.createElement("div");
  dotsEl.className = "cinematic-dots";
  FRAMES.forEach((_,i) => {
    const d = document.createElement("span");
    d.className = "cinematic-dot"+(i===0?" active":"");
    dotsEl.appendChild(d);
  });
  sticky.appendChild(dotsEl);

  // Counter
  const counter = document.createElement("div");
  counter.className = "cinematic-counter";
  counter.textContent = `01 / 0${FRAMES.length}`;
  sticky.appendChild(counter);

  // Personnage SVG
  const char = document.createElement("div");
  char.className = "cinematic-character";
  char.innerHTML = CHARACTER_SVG;
  FLOAT_ICONS.forEach(fi => {
    const el = document.createElement("div");
    el.className = `char-float ${fi.cls}`;
    el.setAttribute("aria-label", fi.label);
    el.innerHTML = fi.svg;
    char.appendChild(el);
  });
  sticky.appendChild(char);

  // Auto-slide toutes les 3.2 secondes
  let cur = 0;
  function goTo(idx){
    const frames = sticky.querySelectorAll(".cinematic-frame");
    const dots   = dotsEl.querySelectorAll(".cinematic-dot");
    frames[cur].classList.remove("active");
    dots[cur].classList.remove("active");
    cur = idx;
    frames[cur].classList.add("active");
    dots[cur].classList.add("active");
    counter.textContent = `0${cur+1} / 0${FRAMES.length}`;
  }
  setInterval(() => goTo((cur+1) % FRAMES.length), 3200);

  // Dots cliquables
  dotsEl.addEventListener("click", e => {
    const dot = e.target.closest(".cinematic-dot");
    if(!dot) return;
    const idx = [...dotsEl.querySelectorAll(".cinematic-dot")].indexOf(dot);
    goTo(idx);
  });

  // Personnage apparaît quand la section entre dans le viewport
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        char.classList.add("visible");
        setTimeout(() => { char.classList.add("draw"); }, 400);
        char.querySelectorAll(".char-float").forEach((fl, i) => {
          setTimeout(() => fl.classList.add("show"), 700 + i*200);
        });
        io.unobserve(section);
      }
    });
  }, { threshold: 0.3 });
  io.observe(section);
}
