import { initLang, currentLang }   from "./core/i18n.js";
import { initContactLinks }         from "./core/contact-links.js";
import { initSocials }              from "./core/socials.js";
import { initReveal }               from "./core/reveal.js";
import { initNav }                  from "./core/nav.js";
import { initParticles }            from "./core/particles.js";

import { initHero }                 from "./sections/hero/hero.js";
import { initBandeau }              from "./sections/bandeau/bandeau.js";
import { initCinematic }            from "./sections/cinematic/cinematic.js";
import { initProcessus, updateProcessusLang } from "./sections/processus/processus.js";
import { initRoles }                from "./sections/roles/roles.js";
import { initStats }                from "./sections/stats/stats.js";
import { initCompetences }          from "./sections/competences/competences.js";
import { initExperience }           from "./sections/experience/experience.js";
import { initEvents }               from "./sections/events/events.js";
import { initProjects }             from "./sections/projects/projects.js";
import { initCertifications }       from "./sections/certifications/certifications.js";
import { initFooter }               from "./sections/footer/footer.js";
import { initPeek }                 from "./sections/peek/peek.js";

// 1. Langue + contacts
initLang();
initContactLinks();
initSocials();

// 2. Sections dynamiques
initBandeau();
initCinematic();
initProcessus(currentLang);
initRoles();
initStats();
initCompetences();
initExperience();
initEvents();
initCertifications();
initProjects();

// 3. Reveal
initReveal();

// 4. UI comportementale
initNav();
initHero();
initFooter();
initParticles();
initPeek();

// 5. Langues
window.addEventListener("langchange", ({ detail: { lang } }) => {
  updateProcessusLang(lang);
});
