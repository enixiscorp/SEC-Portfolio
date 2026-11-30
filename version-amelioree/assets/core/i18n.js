// i18n — gestion du switch de langue FR / EN
// Les textes statiques du HTML portent [data-fr] et [data-en].
// Les sections dynamiques écoutent l'événement "langchange".

export let currentLang = localStorage.getItem("lang") || "fr";

export function setLang(lang){
  if(lang !== "fr" && lang !== "en") return;
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.setAttribute("lang", lang);

  // Met à jour tous les éléments avec [data-fr] / [data-en]
  document.querySelectorAll("[data-fr]").forEach(el => {
    el.textContent = lang === "fr" ? el.dataset.fr : (el.dataset.en || el.dataset.fr);
  });
  document.querySelectorAll("[data-fr-html]").forEach(el => {
    el.innerHTML = lang === "fr" ? el.dataset.frHtml : (el.dataset.enHtml || el.dataset.frHtml);
  });

  // Met à jour les boutons de langue dans la nav
  document.querySelectorAll(".nav-lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Émet un événement pour que les sections dynamiques se rechargent
  window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initLang(){
  // Applique la langue au chargement
  setLang(currentLang);
}
