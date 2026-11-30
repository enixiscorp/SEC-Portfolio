# Portfolio SEC — version améliorée (30/11/2026)

Copie complète du portfolio. L'original (dossier parent) n'a pas été modifié, y compris vos modifications non enregistrées.
Pour tester : ouvrir ce dossier et lancer `python -m http.server 5173`, puis http://localhost:5173

Inspiration : martketing.fr (bandeau ✦, galerie numérotée « Œuvre 01/08 », widget « Pas maintenant ? », CTA « On travaille ensemble ? »).
marketing.fr est une encyclopédie, rien de repris.
Aucun chiffre ni aucune réalisation ajoutés : tout vient de vos fichiers (expériences, stats, projets).

## Nouveautés
1. **Compétences qui se déplient** : 8 domaines numérotés. Sur ordinateur, liste à gauche et panneau à droite qui défile tout seul (barre de minuterie, pause au survol). Sur mobile, accordéon. Chaque domaine affiche une phrase, une preuve chiffrée tirée de votre parcours, puis les compétences qui apparaissent une à une. Navigation au clavier (flèches).
2. **Section Impact** : titre « Des résultats mesurés, pas promis ». Au centre du cercle, une légende présente chaque chiffre avec son contexte (avant, il fallait survoler pour comprendre).
3. **Bandeau défilant ✦** sous le hero : vos domaines d'intervention.
4. **Réalisations** : section renommée, cartes numérotées « Réalisation 01 / 14 », zoom doux sur l'image.
5. **Contact** : « On travaille ensemble ? » et 3 étapes (vous m'écrivez → on clarifie le besoin → je propose un plan d'action).
6. **Bulle WhatsApp flottante** après le hero, avec « Pas maintenant » (ne revient pas pendant la visite).
7. **Hero plus lisible** : les mots-clés en fond s'effacent au centre derrière le nom et l'accroche.
8. **Menu** dans l'ordre réel de la page (Méthode, Rôles, Impact, Profil…).

## Bugs corrigés
- Passer en EN rendait toute la section « Ma méthode » invisible (les éléments recréés n'étaient plus animés). Corrigé pour toutes les sections.
- Une image de projet manquante provoquait une erreur JavaScript au lieu d'afficher l'icône de remplacement.
- Apparitions au scroll : cascade légère et respect du réglage « réduire les animations ».

## Fichiers modifiés / ajoutés
index.html, assets/main.js, core/reveal.js, core/reveal.css,
sections/competences/* (3), sections/stats/stats.js + .css, sections/projects/projects.js + .css,
sections/contact/contact.css, sections/hero/hero.css,
nouveaux : sections/bandeau/*, sections/peek/*
