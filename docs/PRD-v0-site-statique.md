# PRD — Site statique v0 (Next.js)

## Contexte
Ce projet est le point de départ d’un walkthrough technique qui montrera comment ajouter progressivement un CMS (Strapi) à un site personnel existant.

⚠️ À ce stade, le site doit être 100 % statique.  
Aucune API, aucun CMS, aucune abstraction de données.

---

## Objectif
Créer un site personnel fictif (CV en ligne) :
- simple,
- lisible,
- entièrement hardcodé dans les vues,
- servant de base à une future CMS-isation.

Le site doit être compréhensible sans contexte, mais conçu pour évoluer.

---

## Stack technique
- Framework : Next.js (App Router)
- Langage : TypeScript
- Styling : libre (CSS simple ou Tailwind accepté)
- Aucune dépendance externe inutile

---

## Personnage
- Nom : Clark Kent
- Métier : Journaliste
- Univers : réaliste (aucune référence explicite à Superman ou DC)

Le personnage sert uniquement de support pédagogique.

---

## Pages à créer

### 1. Page d’accueil (`/`)
Contenu hardcodé directement dans le JSX.

Sections attendues :
- Header
  - Nom
  - Rôle / accroche courte
- À propos
  - Bio courte
- Expériences
  - Daily Planet — Journalist
  - Side projects / investigations
- Projets
  - Articles
  - Enquêtes

Aucune donnée ne doit venir d’un fichier JSON ou d’un mock.

---

## Contraintes importantes (à respecter strictement)

- ❌ Pas de CMS
- ❌ Pas d’API
- ❌ Pas de fichiers de données séparés
- ❌ Pas de logique anticipant Strapi

- ✅ Tout le contenu est écrit en dur dans les composants
- ✅ Le code doit être simple, lisible, pédagogique
- ✅ Le site doit fonctionner avec `npm run dev`

---

## Structure attendue du repo (partie concernée)
```
site-statique/
  src/
    app/
      page.tsx
```

Les composants peuvent être factorisés si cela améliore la lisibilité, mais ce n’est pas obligatoire.

---

## Hors scope
- SEO avancé
- Responsive poussé
- Animations
- Dark mode
- Tests
- Déploiement

---

## Critère de succès
- Le site démarre sans erreur
- Le CV est lisible et crédible
- On peut clairement identifier ce qui sera CMS-isé plus tard