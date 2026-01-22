# CMS-iser un site perso avec Strapi — Walkthrough (v0)

Ce dépôt accompagne l’article *“CMS-iser son site perso / CV avec Strapi”*.

À ce stade (`v0-site-statique`), le projet correspond **au point de départ du walkthrough** :  
un site personnel fictif, entièrement statique, codé en dur dans les vues.

Aucun CMS.  
Aucune API.  
Aucune magie.

C’est volontaire.

---

## Pourquoi ce dépôt existe

L’objectif de ce projet n’est pas de fournir un starter kit prêt pour la production.

L’objectif est de montrer **comment on ajoute un CMS à un site existant**, sans repartir de zéro, et sans laisser l’outil dicter l’architecture.

Pour ça, on commence par la situation la plus simple et la plus courante :  
un site perso statique.

---

## État actuel du projet (v0)

- Un CV fictif (Clark Kent), codé directement dans les pages
- Aucune abstraction
- Aucun contenu dynamique
- Un lien vers une future section blog (placeholder)

C’est ce point de départ qui servira de base pour la CMS-isation dans les prochaines étapes.

---

## Structure du projet
```
├── site-statique/ # Le site Next.js, entièrement hardcodé
├── docs/ # Notes et repères du walkthrough
├── README.md
```

- `site-statique/`  
  Contient le site web statique.  
  Tout le contenu est écrit directement dans les composants.

- `docs/`  
  Contient les notes du walkthrough et servira de fil narratif pour la suite.

---

## Lancer le site statique

### Pré-requis
- Node.js 18+

### Installation
```bash
cd site-statique
npm install
npm run dev
```
Le site est accessible sur http://localhost:3000.

Et la suite ?
Les prochaines étapes du walkthrough seront ajoutées progressivement, sous forme de nouveaux tags Git :

* ajout d’une infrastructure locale

* ajout d’un backoffice CMS avec Strapi

* CMS-isation progressive du site

* ajout d’une section blog

Chaque étape correspondra à un tag explicite, permettant de naviguer dans l’évolution du projet.

Important
Ce projet est pédagogique.

Il est conçu pour être : lu, compris, exploré.

Pas pour être déployé tel quel en production.

