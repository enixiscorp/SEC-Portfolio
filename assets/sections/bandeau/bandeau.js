import { currentLang } from "../../core/i18n.js";
import { T } from "../../core/translations.js";

function renderBandeau(lang){
  const el = document.getElementById("bandeau");
  if(!el) return;
  const track = el.querySelector(".bandeau-track");
  if(!track) return;
  const items = T[lang]?.bandeau || T.fr.bandeau;
  const html = items.map(item =>
    `<span class="bandeau-item">${item}<span class="bandeau-sep">✦</span></span>`
  ).join("");
  track.innerHTML = html + html;
}

export function initBandeau(){
  renderBandeau(currentLang);
  window.addEventListener("langchange", ({ detail:{ lang } }) => renderBandeau(lang));
}
