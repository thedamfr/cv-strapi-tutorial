# CMS-iser un site perso avec Strapi — Walkthrough

Ce dépôt accompagne l'article *"CMS-iser son site perso / CV avec Strapi"*.

Ce projet **pédagogique** montre **comment ajouter un CMS à un site existant**, étape par étape, sans repartir de zéro.

Le projet est maintenant à la **version 6** : le CV est entièrement administrable via Strapi, avec un système de composants réutilisables et une page Next.js 100% dynamique.

---

## Pourquoi ce dépôt existe

L’objectif de ce projet n’est pas de fournir un starter kit prêt pour la production.

L’objectif est de montrer **comment on ajoute un CMS à un site existant**, sans repartir de zéro, et sans laisser l’outil dicter l’architecture.

Le dépôt utilise des **tags Git** pour marquer chaque étape : vous pouvez checkout n'importe quelle version pour voir l'évolution progressive du projet, de v0 (site statique) à v6 (CMS complet).

---

## État actuel du projet (v6)

- ✅ Infrastructure Docker complète (PostgreSQL, MinIO)
- ✅ Strapi CMS avec Content Type Resume et composants
- ✅ Uploads médias vers MinIO (S3-compatible)
- ✅ Next.js dynamique avec service layer TypeScript
- ✅ CV entièrement éditable via l'admin Strapi
- ✅ Page web générée automatiquement depuis l'API

---

## Structure du projet
```
├── cms/                    # Strapi CMS (TypeScript)
│   ├── config/             # Configuration
│   ├── src/api/resume/     # Content Type Resume
│   └── src/components/resume/  # Composants CV
├── site-statique/          # Next.js 15 App Router
│   ├── src/app/            # Pages
│   └── src/services/       # Service layer Strapi
├── docs/                   # PRDs et documentation
├── docker-compose.yml      # Infrastructure
├── setup-minio-bucket.sh   # Script MinIO
└── README.md
```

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

## 🏷️ Tags et versions

Chaque tag correspond à une fonctionnalité complète et testée. Vous pouvez checkout n'importe quel tag pour voir l'état du projet à ce moment-là.

### Version actuelle : **v6-complete-resume** ✅

| Tag | Description | Contenu |
|-----|-------------|---------|
| **v0-site-statique** | Point de départ | Site Next.js statique avec contenu hardcodé |
| **v1-infra-locale** | Infrastructure Docker | PostgreSQL + MinIO dans docker-compose.yml |
| **v2-ajouter-cms** | Premier Strapi | Strapi installé et connecté à PostgreSQL |
| **v3-strapi-minio** | Upload vers MinIO | Provider S3 configuré, script setup-minio-bucket.sh |
| **v4-avatar** | Première connexion | Content Type Resume avec avatar, service layer Next.js |
| **v5-fullname** | Ajout du nom | Champ fullName, refactoring fetchResumeFromStrapi() |
| **v6-complete-resume** | Migration complète | Tous les champs du CV avec composants, page dynamique |

### Checkout un tag

```bash
git checkout v4-avatar  # Voir l'état à la version 4
git checkout main       # Revenir à la dernière version
```

---

Les prochaines étapes du walkthrough seront ajoutées progressivement, sous forme de nouveaux tags Git :

* ajout d'une infrastructure locale ✅

* ajout d'un backoffice CMS avec Strapi ✅

* CMS-isation progressive du site ✅

* ajout d’une section blog

Chaque étape correspondra à un tag explicite, permettant de naviguer dans l’évolution du projet.

Important
Ce projet est pédagogique.

Il est conçu pour être : lu, compris, exploré.

Pas pour être déployé tel quel en production.

