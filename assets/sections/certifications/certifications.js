// Certifications — bilingue FR/EN
import { ICONS } from "../../core/icons.js";
import { CERTS } from "./certifications.data.js";
import { currentLang } from "../../core/i18n.js";

const UI = {
  fr: "Voir le certificat",
  en: "View certificate",
};

function render(lang){
  const certGrid = document.getElementById("certGrid");
  if(!certGrid) return;
  const label = UI[lang]||UI.fr;
  certGrid.innerHTML = CERTS.map(c=>`
    <a class="cert-card" href="${c.link}" target="_blank" rel="noopener" data-reveal>
      <div class="cert-badge">${ICONS.cert}</div>
      <div class="cert-title">${c.title}</div>
      <div class="cert-meta"><span>${c.issuer}</span><span>${c.date}</span></div>
      <span class="cert-link">${label} ${ICONS.external}</span>
    </a>`).join("");
}

export function initCertifications(){
  render(currentLang);
  window.addEventListener("langchange", ({ detail:{lang} })=>render(lang));
}
