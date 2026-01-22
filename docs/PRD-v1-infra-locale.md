# PRD — v1 : Infrastructure locale (Postgres + MinIO)

## Contexte
Ce projet est un walkthrough pédagogique qui montre comment ajouter progressivement un CMS (Strapi) à un site personnel existant.

À ce stade (v1), le site reste entièrement statique.  
L’objectif est uniquement de poser une infrastructure locale cohérente et réaliste, sans encore l’utiliser.

---

## Objectif
Mettre en place une infrastructure locale minimale, via Docker Compose, comprenant :
- une base de données relationnelle (Postgres),
- un stockage objet compatible S3 (MinIO).

Cette infrastructure servira plus tard au CMS, mais ne doit rien imposer pour l’instant.

---

## Hors scope explicite
- Pas de Strapi
- Pas de CMS
- Pas de lien avec le site statique
- Pas de migration, seed ou script avancé
- Pas de configuration applicative “future-proof”

---

## Livrables attendus

### 1. Fichier `docker-compose.yml` à la racine du repo

Il doit définir uniquement les services suivants :

#### Postgres
- Image officielle Postgres
- Version stable (ex: 15 ou 16)
- Base de données nommée explicitement (ex: `strapi`)
- Utilisateur et mot de passe configurables via variables d’environnement
- Volume Docker pour la persistance des données
- Port exposé pour un accès local (ex: 5432)

#### MinIO
- Image officielle MinIO
- Mode serveur
- Clés d’accès configurables via variables d’environnement
- Console d’administration accessible via un port exposé
- Volume Docker pour la persistance
- Aucun bucket pré-créé

---

## Note importante pour la suite du walkthrough

Même si MinIO est utilisé comme stockage objet, les buckets devront être créés plus tard avec des outils compatibles S3 (par exemple `aws-cli` ou `s3cmd`), et non via l’interface ou les outils natifs MinIO.

Cette contrainte est liée au fonctionnement du SDK S3 utilisé par Strapi pour la gestion des médias.

Cette étape ne fait pas partie de v1 et sera traitée explicitement plus tard dans le walkthrough.

---

## Contraintes importantes
- L’infrastructure doit démarrer avec la commande :
  ```bash
  docker compose up
  ```
- Les services doivent être indépendants du site statique
- Aucun service ne doit dépendre d’un autre inutilement
- Le fichier doit être lisible et pédagogique
- Pas d’optimisation prématurée
- Pas de commentaire “pour plus tard” dans le YAML

---

## Structure attendue du repo (à ce stade)

```
.
├── docker-compose.yml
├── .env.example
├── site-statique/
├── docs/
├── README.md
```


Le contenu de `site-statique/` ne doit pas être modifié.

---

## Critères de succès
- `docker compose up` démarre Postgres et MinIO sans erreur
- Les volumes persistent après un restart
- Les ports exposés permettent d’accéder :
  - à Postgres
  - à la console MinIO
- Aucun impact sur le site statique

---

## Note pédagogique
Cette étape a pour but de montrer qu’on pose l’infrastructure avant d’ajouter les outils, même si elle n’est pas encore utilisée.

La simplicité et la clarté sont prioritaires sur la complétude.