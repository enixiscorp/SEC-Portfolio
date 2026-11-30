// Modal de téléchargement du CV — 4 versions : Dark/Light × FR/EN
// Pour l'instant un seul fichier PDF est disponible (FR) ;
// les autres liens pointent vers le même fichier jusqu'à ce que les versions soient créées.

const CV_FILES = {
  "dark-fr":  "assets/cv/CV_Edem_Cyrille_Sossouvi.pdf",
  "dark-en":  "assets/cv/CV_Edem_Cyrille_Sossouvi.pdf",   // remplacer par la version EN quand prête
  "light-fr": "assets/cv/CV_Edem_Cyrille_Sossouvi.pdf",   // remplacer par la version Light quand prête
  "light-en": "assets/cv/CV_Edem_Cyrille_Sossouvi.pdf",   // remplacer par la version Light EN
};

const TEXTS = {
  fr: {
    title: "Télécharger le CV",
    sub:   "Choisissez le format qui vous convient.",
    cards: [
      { key:"dark-fr",  label:"Dark · Français",  lang:"FR", theme:"dark"  },
      { key:"dark-en",  label:"Dark · Anglais",   lang:"EN", theme:"dark"  },
      { key:"light-fr", label:"Light · Français", lang:"FR", theme:"light" },
      { key:"light-en", label:"Light · Anglais",  lang:"EN", theme:"light" },
    ],
    note: "Besoin d'une version personnalisée ? <a id='cvWaNote' href='#'>Contactez-moi sur WhatsApp</a>.",
  },
  en: {
    title: "Download Resume",
    sub:   "Choose the format that suits you.",
    cards: [
      { key:"dark-fr",  label:"Dark · French",   lang:"FR", theme:"dark"  },
      { key:"dark-en",  label:"Dark · English",  lang:"EN", theme:"dark"  },
      { key:"light-fr", label:"Light · French",  lang:"FR", theme:"light" },
      { key:"light-en", label:"Light · English", lang:"EN", theme:"light" },
    ],
    note: "Need a custom version? <a id='cvWaNote' href='#'>Contact me on WhatsApp</a>.",
  },
};

const DOC_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`;

let modal = null;

function buildModal(){
  modal = document.createElement("div");
  modal.className = "cv-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = `
    <div class="cv-modal-backdrop" id="cvModalBackdrop"></div>
    <div class="cv-modal-box">
      <button class="cv-modal-close" id="cvModalClose" aria-label="Fermer">
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="m6.4 5 12.6 12.6-1.4 1.4L5 6.4 6.4 5Zm12.6 1.4L6.4 19 5 17.6 17.6 5 19 6.4Z"/></svg>
      </button>
      <h2 class="cv-modal-title" id="cvModalTitle"></h2>
      <p class="cv-modal-sub" id="cvModalSub"></p>
      <div class="cv-modal-grid" id="cvModalGrid"></div>
      <p class="cv-modal-note" id="cvModalNote"></p>
    </div>`;
  document.body.appendChild(modal);

  document.getElementById("cvModalClose").addEventListener("click", closeCvModal);
  document.getElementById("cvModalBackdrop").addEventListener("click", closeCvModal);
  document.addEventListener("keydown", e => {
    if(e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeCvModal();
  });
}

function renderModal(lang){
  const t = TEXTS[lang] || TEXTS.fr;
  document.getElementById("cvModalTitle").textContent = t.title;
  document.getElementById("cvModalSub").textContent = t.sub;
  document.getElementById("cvModalNote").innerHTML = t.note;
  document.getElementById("cvModalGrid").innerHTML = t.cards.map(c => `
    <a class="cv-card" href="${CV_FILES[c.key]}" download aria-label="${c.label}">
      <div class="cv-card-preview cv-card-preview-${c.theme}">
        ${DOC_ICON}
        <div class="cv-preview-lines">
          <span style="color:${c.theme==='light'?'#0066cc':'#2f9bff'}"></span>
          <span style="color:${c.theme==='light'?'#0066cc':'#2f9bff'}"></span>
          <span style="color:${c.theme==='light'?'#0066cc':'#2f9bff'}"></span>
        </div>
      </div>
      <span class="cv-card-label">${c.label}</span>
      <span class="cv-card-badge">${c.lang}</span>
    </a>
  `).join("");

  // Wire WhatsApp note link
  const waNote = document.getElementById("cvWaNote");
  if(waNote){
    import("../../core/config.js").then(({ waLink }) => { waNote.href = waLink; });
  }
}

export function openCvModal(lang = "fr"){
  if(!modal) buildModal();
  renderModal(lang);
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("cv-modal-open");
}

export function closeCvModal(){
  if(!modal) return;
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cv-modal-open");
}
