// Bandeau défilant (v2) — inspiré du bandeau « ✦ » de martketing.fr.
// Duplique le contenu pour une boucle sans couture ; pause au survol (CSS).
export function initBandeau(){
  const track = document.querySelector(".bandeau-track");
  if(!track || track.dataset.ready) return;
  track.dataset.ready = "1";
  const html = track.innerHTML;
  track.innerHTML = html + html.replace(/<span>/g, '<span aria-hidden="true">').replace(/<i>/g, '<i aria-hidden="true">');
}
