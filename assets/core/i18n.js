// i18n — switch FR / EN
// Stratégie : un fichier translations.js central couvre tous les textes.
// applyTranslations() met à jour le DOM statique + émet "langchange"
// pour que les sections dynamiques se rechargent.
import { T } from "./translations.js";

export let currentLang = localStorage.getItem("lang") || "fr";

// Helper : met à jour innerHTML ou textContent d'un sélecteur
function set(selector, key, lang, useHTML = false){
  const val = T[lang]?.[key];
  if(val === undefined) return;
  document.querySelectorAll(selector).forEach(el => {
    if(useHTML) el.innerHTML = val;
    else el.textContent = val;
  });
}
function setHTML(selector, key, lang){ set(selector, key, lang, true); }

export function applyTranslations(lang){
  const t = T[lang] || T.fr;

  // ── NAV ──
  document.querySelectorAll(".nav-cv, .btn-cv-modal").forEach(el => {
    // Ne met à jour que les spans texte, pas les SVG
    const span = el.querySelector("span[data-fr], span[data-en]");
    if(span){ span.textContent = t["nav-cv"]; return; }
    if(el.tagName === "BUTTON" || el.tagName === "A"){
      // Préserver les SVG enfants
      const svgEl = el.querySelector("svg");
      el.textContent = t["nav-cv"];
      if(svgEl) el.prepend(svgEl);
    }
  });

  // ── HERO ──
  const eyebrow = document.querySelector(".eyebrow");
  if(eyebrow) eyebrow.textContent = t["eyebrow"];

  const tagline = document.querySelector(".hero-tagline");
  if(tagline) tagline.textContent = t["hero-tagline"];

  // Bouton WA hero — préserver l'icône SVG
  const waHero = document.getElementById("waHero");
  if(waHero){
    const svg = waHero.querySelector("svg");
    waHero.textContent = t["wa-hero"];
    if(svg) waHero.prepend(svg);
  }

  // ── RÔLES (textes statiques HTML) ──
  const rolesTag = document.querySelector("#roles .roles-header .tag");
  if(rolesTag) rolesTag.textContent = t["roles-tag"];
  const rolesH2 = document.querySelector("#roles .roles-header h2");
  if(rolesH2) rolesH2.innerHTML = t["roles-h2"];
  const rolesSub = document.querySelector("#roles .roles-header p:not(.tag)");
  if(rolesSub) rolesSub.textContent = t["roles-sub"];

  // ── PROFIL ──
  const profilTag = document.querySelector("#profil .tag");
  if(profilTag) profilTag.textContent = t["profil-tag"];
  const profilH2 = document.querySelector("#profil h2");
  if(profilH2) profilH2.innerHTML = t["profil-h2"];
  const profilPs = document.querySelectorAll("#profil .profil-text");
  if(profilPs[0]) profilPs[0].innerHTML = t["profil-p1"];
  if(profilPs[1]) profilPs[1].innerHTML = t["profil-p2"];

  // ── COMPÉTENCES ──
  const compTag = document.querySelector("#competences .tag");
  if(compTag) compTag.textContent = t["competences-tag"];
  const compH2 = document.querySelector("#competences h2");
  if(compH2) compH2.innerHTML = t["competences-h2"];

  // ── EXPÉRIENCE ──
  const expTag = document.querySelector("#experience .tag");
  if(expTag) expTag.textContent = t["experience-tag"];
  const expH2 = document.querySelector("#experience h2");
  if(expH2) expH2.innerHTML = t["experience-h2"];

  // ── ÉVÉNEMENTS ──
  const evTag = document.querySelector("#events .tag");
  if(evTag) evTag.textContent = t["events-tag"];
  const evH2 = document.querySelector("#events h2");
  if(evH2) evH2.innerHTML = t["events-h2"];

  // ── PROJETS ──
  const projTag = document.querySelector("#projets .tag");
  if(projTag) projTag.textContent = t["projets-tag"];
  const projH2 = document.querySelector("#projets h2");
  if(projH2) projH2.innerHTML = t["projets-h2"];
  const projSub = document.querySelector("#projets .profil-text");
  if(projSub) projSub.textContent = t["projets-sub"];
  const filters = document.querySelectorAll("#projectFilters [data-filter]");
  filters.forEach(btn => {
    const key = "filter-" + btn.dataset.filter;
    if(t[key]) btn.textContent = t[key];
  });

  // ── CERTIFICATIONS ──
  const certTag = document.querySelector("#certifications .tag");
  if(certTag) certTag.textContent = t["certs-tag"];
  const certH2 = document.querySelector("#certifications h2");
  if(certH2) certH2.innerHTML = t["certs-h2"];

  // ── CONTACT ──
  const ctTag = document.querySelector("#contact .tag");
  if(ctTag) ctTag.textContent = t["contact-tag"];
  const ctH2 = document.querySelector("#contact h2");
  if(ctH2) ctH2.innerHTML = t["contact-h2"];
  const ctSub = document.querySelector("#contact .profil-text");
  if(ctSub) ctSub.textContent = t["contact-sub"];
  const waContact = document.getElementById("waContact");
  if(waContact){
    const svg = waContact.querySelector("svg");
    waContact.textContent = t["wa-contact"];
    if(svg) waContact.prepend(svg);
  }
  const mailContact = document.getElementById("mailContact");
  if(mailContact){
    const svg = mailContact.querySelector("svg");
    mailContact.textContent = t["mail-contact"];
    if(svg) mailContact.prepend(svg);
  }

  // ── FOOTER ──
  const yearEl = document.getElementById("year");
  const footerP = yearEl?.closest("p");
  if(footerP && yearEl){
    footerP.innerHTML = `© <span id="year">${new Date().getFullYear()}</span> Edem Cyrille Sossouvi — ${t["footer-copy"]}.`;
  }
  const backTop = document.getElementById("backTop");
  if(backTop) backTop.textContent = t["back-top"];

  // ── PEEK / bulle flottante ──
  const peekTitle = document.querySelector(".peek-title");
  if(peekTitle) peekTitle.textContent = t["peek-title"];
  const peekCta = document.querySelector(".peek-cta");
  if(peekCta) peekCta.textContent = t["peek-cta"];
  const peekDismiss = document.querySelector(".peek-dismiss");
  if(peekDismiss) peekDismiss.textContent = t["peek-dismiss"];

  // ── MENU ──
  const menuControlsLabel = document.querySelector(".menu-controls-label");
  if(menuControlsLabel) menuControlsLabel.textContent = t["menu-controls"];

  // ── Boutons langue actif ──
  document.querySelectorAll(".nav-lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.documentElement.setAttribute("lang", lang);
}

export function setLang(lang){
  if(lang !== "fr" && lang !== "en") return;
  currentLang = lang;
  localStorage.setItem("lang", lang);
  applyTranslations(lang);
  // Sections dynamiques qui ont leur propre logique de traduction
  window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initLang(){
  applyTranslations(currentLang);
}
