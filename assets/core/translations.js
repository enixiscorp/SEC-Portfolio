// Traductions FR / EN — couvre tous les textes visibles du site.
// Structure : chaque clé correspond à un sélecteur CSS ou un identifiant logique.
// applyTranslations(lang) est appelé par i18n.js à chaque changement de langue.

export const T = {
  fr: {
    // ── NAV ──
    "nav-cv":          "Télécharger le CV",
    "nav-cv-en":       "Télécharger le CV",   // inutilisé côté FR

    // ── HERO ──
    "eyebrow":         "Ouvert à la mobilité · Lomé, Togo",
    "hero-role":       "Responsable Opérations &amp; Optimisation des Processus <span class='dot'>•</span> Data &amp; Performance <span class='dot'>•</span> Management d'Équipes",
    "hero-tagline":    "Je transforme des opérations complexes en systèmes pilotés par la donnée — processus, équipes et performance, alignés vers un même résultat.",
    "wa-hero":         "Me contacter sur WhatsApp",
    "cv-hero":         "Télécharger le CV",

    // ── BANDEAU ──
    "bandeau": ["Optimisation des processus","Data & KPIs","Management d'équipes","Transformation digitale","Pilotage opérationnel","Lean Management","Amélioration continue","Relation client","Automatisation","Multi-marchés"],

    // ── RÔLES ──
    "roles-tag":       "Mes Rôles",
    "roles-h2":        "Plusieurs casquettes, <span class='grad-text'>une seule ambition</span>",
    "roles-sub":       "Passe la souris pour explorer chaque facette de mon parcours.",
    "roles-counter":   "/ 5 rôles explorés",

    // ── STATS ──
    "stats-h2":        "Des résultats <span class='grad-text'>mesurés, pas promis</span>",
    "stats-sub":       "Chaque chiffre vient d'une mission réelle. Survolez-le pour voir son contexte.",
    "stats-hint":      "SURVOLEZ UN CHIFFRE",

    // ── PROFIL ──
    "profil-tag":      "01 · Profil",
    "profil-h2":       "Optimiser ce qui fonctionne, <span class='grad-text'>réparer ce qui grince</span>.",
    "profil-p1":       "Professionnel de l'optimisation des processus, des opérations et de la performance, avec une expérience dans la banque, les opérations technologiques, le conseil et la transformation digitale. J'interviens à l'interface entre <strong>processus, données, équipes et performance</strong> pour structurer les activités, fiabiliser les opérations et améliorer la prise de décision.",
    "profil-p2":       "Mon parcours couvre le pilotage opérationnel, l'analyse de données, le management d'équipes, la relation client, le développement commercial, la qualité et la conformité. Habitué à concevoir des procédures, tableaux de bord et systèmes de suivi adaptés aux enjeux métiers — avec une approche orientée <strong>résultats, amélioration continue</strong> et transformation des problématiques opérationnelles en solutions concrètes.",

    // ── COMPÉTENCES ──
    "competences-tag": "02 · Compétences",
    "competences-h2":  "Un répertoire construit <span class='grad-text'>sur le terrain</span>",

    // ── EXPÉRIENCE ──
    "experience-tag":  "03 · Expérience",
    "experience-h2":   "Un parcours <span class='grad-text'>multi-marchés</span>",

    // ── ÉVÉNEMENTS ──
    "events-tag":      "04 · Évènements",
    "events-h2":       "Interventions &amp; <span class='grad-text'>Masterclass</span>",

    // ── PROJETS ──
    "projets-tag":     "05 · Projets",
    "projets-h2":      "Ressources &amp; sites <span class='grad-text'>réalisés</span>",
    "projets-sub":     "Un aperçu des ressources conçues (formations, fichiers, business cases…) et des sites vitrines livrés. Les ressources confidentielles ne sont visibles qu'en aperçu (jusqu'à 5 pages) — le reste est disponible sur demande.",
    "filter-all":      "Tous",
    "filter-ressource":"Ressources",
    "filter-site":     "Sites Web",

    // ── CERTIFICATIONS ──
    "certs-tag":       "06 · Certifications",
    "certs-h2":        "Apprentissage <span class='grad-text'>continu</span>",

    // ── CONTACT ──
    "contact-tag":     "07 · Contact",
    "contact-h2":      "Construisons <span class='grad-text'>la prochaine étape</span>",
    "contact-sub":     "Un projet, une opportunité, une mission de conseil ? Le plus rapide est WhatsApp — un message est déjà prêt.",
    "wa-contact":      "Démarrer une conversation WhatsApp",
    "mail-contact":    "Envoyer un e-mail",

    // ── FOOTER ──
    "footer-copy":     "Optimiseur de Processus",
    "back-top":        "↑ Haut de page",

    // ── PEEK ──
    "peek-title":      "Un process qui grince ?",
    "peek-cta":        "Parlons-en sur WhatsApp →",
    "peek-dismiss":    "Pas maintenant",

    // ── MENU ──
    "menu-cv":         "Télécharger le CV",
    "menu-mail":       "E-mail",
    "menu-controls":   "Langue",
  },

  en: {
    // ── NAV ──
    "nav-cv":          "Download Resume",

    // ── HERO ──
    "eyebrow":         "Open to relocation · Lomé, Togo",
    "hero-role":       "Operations Manager &amp; Process Optimizer <span class='dot'>•</span> Data &amp; Performance <span class='dot'>•</span> Team Management",
    "hero-tagline":    "I turn complex operations into data-driven systems — processes, teams and performance aligned toward a single outcome.",
    "wa-hero":         "Contact me on WhatsApp",
    "cv-hero":         "Download Resume",

    // ── BANDEAU ──
    "bandeau": ["Process Optimization","Data & KPIs","Team Management","Digital Transformation","Operational Steering","Lean Management","Continuous Improvement","Client Relations","Automation","Multi-market"],

    // ── RÔLES ──
    "roles-tag":       "My Roles",
    "roles-h2":        "Multiple hats, <span class='grad-text'>one ambition</span>",
    "roles-sub":       "Hover to explore each facet of my journey.",
    "roles-counter":   "/ 5 roles explored",

    // ── STATS ──
    "stats-h2":        "Results <span class='grad-text'>measured, not promised</span>",
    "stats-sub":       "Every number comes from a real engagement. Hover to see its context.",
    "stats-hint":      "HOVER A NUMBER",

    // ── PROFIL ──
    "profil-tag":      "01 · Profile",
    "profil-h2":       "Optimize what works, <span class='grad-text'>fix what doesn't</span>.",
    "profil-p1":       "Process optimization, operations and performance professional with experience in banking, tech operations, consulting and digital transformation. I operate at the intersection of <strong>processes, data, teams and performance</strong> to structure activities, stabilize operations and improve decision-making.",
    "profil-p2":       "My background covers operational steering, data analysis, team management, client relations, business development, quality and compliance. I routinely design procedures, dashboards and tracking systems tailored to business needs — with a focus on <strong>results, continuous improvement</strong> and turning operational challenges into concrete solutions.",

    // ── COMPÉTENCES ──
    "competences-tag": "02 · Skills",
    "competences-h2":  "A skill set built <span class='grad-text'>in the field</span>",

    // ── EXPÉRIENCE ──
    "experience-tag":  "03 · Experience",
    "experience-h2":   "A <span class='grad-text'>multi-market</span> career",

    // ── ÉVÉNEMENTS ──
    "events-tag":      "04 · Events",
    "events-h2":       "Talks &amp; <span class='grad-text'>Masterclasses</span>",

    // ── PROJETS ──
    "projets-tag":     "05 · Projects",
    "projets-h2":      "Resources &amp; sites <span class='grad-text'>delivered</span>",
    "projets-sub":     "A selection of resources (training materials, files, business cases…) and landing pages delivered. Confidential resources show a preview of up to 5 pages — the rest is available on request.",
    "filter-all":      "All",
    "filter-ressource":"Resources",
    "filter-site":     "Websites",

    // ── CERTIFICATIONS ──
    "certs-tag":       "06 · Certifications",
    "certs-h2":        "Continuous <span class='grad-text'>learning</span>",

    // ── CONTACT ──
    "contact-tag":     "07 · Contact",
    "contact-h2":      "Let's build <span class='grad-text'>the next step</span>",
    "contact-sub":     "A project, an opportunity, a consulting mission? The fastest way is WhatsApp — a message is ready to send.",
    "wa-contact":      "Start a WhatsApp conversation",
    "mail-contact":    "Send an email",

    // ── FOOTER ──
    "footer-copy":     "Process Optimizer",
    "back-top":        "↑ Back to top",

    // ── PEEK ──
    "peek-title":      "A process that's grinding?",
    "peek-cta":        "Let's talk on WhatsApp →",
    "peek-dismiss":    "Not now",

    // ── MENU ──
    "menu-cv":         "Download Resume",
    "menu-mail":       "Email",
    "menu-controls":   "Language",
  }
};
