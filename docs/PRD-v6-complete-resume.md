# PRD — v6 : CV complet géré par Strapi

## Contexte
À ce stade :
- La photo de profil est pilotée par Strapi (v4)
- Le nom complet est piloté par Strapi (v5)
- **Tout le reste du CV est encore hardcodé dans Next.js**

La v6 vise à **transférer l'intégralité du contenu du CV dans Strapi**, tout en gardant une structure de données cohérente et évolutive.

---

## Objectif
Migrer **100% du contenu visible** du CV vers Strapi, en structurant les données de manière logique et réutilisable.

---

## Analyse du contenu actuel (page.tsx)

### 1. Header (déjà fait partiellement)
- ✅ `fullName` : Text (fait en v5)
- ✅ `avatar` : Media (fait en v4)
- ❌ `jobTitle` : Text - ex: "Journaliste d'investigation"
- ❌ `location` : Text - ex: "Metropolis"

### 2. Section "À propos"
- ❌ `about` : Rich Text (Long text) - Paragraphe de présentation

### 3. Section "Compétences"
Structure : **Collection Type** `Skill Category` avec :
- `name` : Text - ex: "Journalisme", "Compétences techniques"
- `skills` : Component (repeatable) avec :
  - `label` : Text - ex: "Rédaction et édition d'articles"

**Pourquoi un Collection Type ?**
- Permet d'ajouter/supprimer des catégories
- Ordre modifiable
- Réutilisable

### 4. Section "Expériences"
Structure : **Collection Type** `Experience` avec :
- `position` : Text - ex: "Journaliste Senior"
- `company` : Text - ex: "Daily Planet"
- `location` : Text - ex: "Metropolis"
- `startDate` : Text - ex: "2015" (simple pour commencer)
- `endDate` : Text - ex: "Présent" (ou vide si en cours)
- `description` : Text (Long text) - Description du poste
- `order` : Number - Pour l'ordre d'affichage

### 5. Section "Études"
Structure : **Collection Type** `Education` avec :
- `institution` : Text - ex: "École de journalisme de Smallville"
- `degree` : Text - ex: "Master en Journalisme d'investigation"
- `startYear` : Text - ex: "2011"
- `endYear` : Text - ex: "2013"
- `order` : Number

### 6. Section "Projets notables"
Structure : **Collection Type** `Project Category` avec :
- `title` : Text - ex: "Articles d'investigation"
- `projects` : Component (repeatable) avec :
  - `description` : Text - ex: "Enquête sur LexCorp..."
- `order` : Number

---

## Architecture Strapi proposée

### Single Type : `Resume`
Contient les infos de base :
- `fullName` : Text ✅
- `avatar` : Media ✅
- `jobTitle` : Text ❌
- `location` : Text ❌
- `about` : Rich Text ❌

### Collection Type : `Skill Category`
- `name` : Text
- `skills` : Component (repeatable) `SkillItem`
  - `label` : Text
- `order` : Number
- Relation : `resume` (oneToOne avec Resume)

### Collection Type : `Experience`
- `position` : Text
- `company` : Text
- `location` : Text
- `startDate` : Text
- `endDate` : Text (nullable)
- `description` : Text (Long text)
- `order` : Number
- Relation : `resume` (oneToOne avec Resume)

### Collection Type : `Education`
- `institution` : Text
- `degree` : Text
- `startYear` : Text
- `endYear` : Text
- `order` : Number
- Relation : `resume` (oneToOne avec Resume)

### Collection Type : `Project Category`
- `title` : Text
- `projects` : Component (repeatable) `ProjectItem`
  - `description` : Text
- `order` : Number
- Relation : `resume` (oneToOne avec Resume)

---

## Approche alternative (plus simple pour commencer)

### Option B : Tout dans le Single Type Resume

Au lieu de créer des Collection Types séparés, on peut utiliser des **Components répétables** directement dans Resume :

```
Resume (Single Type)
├── fullName : Text ✅
├── avatar : Media ✅
├── jobTitle : Text
├── location : Text
├── about : Rich Text
├── skillCategories : Component (repeatable)
│   ├── name : Text
│   └── skills : Component (repeatable)
│       └── label : Text
├── experiences : Component (repeatable)
│   ├── position : Text
│   ├── company : Text
│   ├── location : Text
│   ├── startDate : Text
│   ├── endDate : Text
│   └── description : Text
├── education : Component (repeatable)
│   ├── institution : Text
│   ├── degree : Text
│   ├── startYear : Text
│   └── endYear : Text
└── projectCategories : Component (repeatable)
    ├── title : Text
    └── projects : Component (repeatable)
        └── description : Text
```

**Avantages Option B :**
- Plus simple à gérer (tout au même endroit)
- Pas de relations à gérer
- Un seul endpoint API à appeler
- Ordre géré naturellement par Strapi

**Inconvénients Option B :**
- Moins flexible si on veut réutiliser les expériences ailleurs
- Pas de filtres/recherche sur les expériences individuelles

---

## Décision recommandée

**Pour ce projet pédagogique : Option B (Components)**

Raisons :
1. Plus simple à implémenter
2. Moins de relations = moins de complexité API
3. Un seul fetch dans Next.js
4. Strapi gère l'ordre nativement
5. Suffisant pour un CV personnel

---

## Plan d'implémentation

### Phase 1 : Champs simples du Resume
1. Ajouter `jobTitle`, `location`, `about` au Single Type Resume
2. Mettre à jour le front Next.js

### Phase 2 : Components pour les listes
1. Créer le Component `SkillCategory` avec `SkillItem` imbriqué
2. Créer le Component `Experience`
3. Créer le Component `Education`
4. Créer le Component `ProjectCategory` avec `ProjectItem` imbriqué
5. Les ajouter au Resume

### Phase 3 : Intégration front
1. Mettre à jour le service Strapi
2. Créer les types TypeScript
3. Mettre à jour page.tsx pour utiliser toutes les données

---

## Structure des Components

### Component : `resume.skill-category`
```json
{
  "name": "string",
  "skills": [{
    "label": "string"
  }]
}
```

### Component : `resume.experience`
```json
{
  "position": "string",
  "company": "string",
  "location": "string",
  "startDate": "string",
  "endDate": "string",
  "description": "text"
}
```

### Component : `resume.education`
```json
{
  "institution": "string",
  "degree": "string",
  "startYear": "string",
  "endYear": "string"
}
```

### Component : `resume.project-category`
```json
{
  "title": "string",
  "projects": [{
    "description": "string"
  }]
}
```

---

## Critères de succès

- Le CV entier s'affiche depuis Strapi
- Aucun texte n'est hardcodé dans Next.js (sauf fallbacks)
- La structure Strapi est claire et documentée
- Les types TypeScript sont générés automatiquement
- On peut modifier tout le contenu depuis l'admin Strapi

---

## Hors scope

- Internationalisation (i18n)
- Gestion de versions du CV
- Export PDF
- Thèmes visuels multiples
- Authentification/profils multiples

---

## Tag Git

Après validation :
- commit
- tag : `v6-complete-resume`

---

## Note pédagogique

Cette étape démontre :
- L'utilisation de Components répétables dans Strapi
- La gestion de structures imbriquées
- La différence entre Collection Types et Components
- Comment structurer un contenu complexe de manière maintenable
