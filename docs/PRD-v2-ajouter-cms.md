# PRD — v2 : Ajouter Strapi (sans médias, sans front)

## Objectif
Ajouter un backoffice Strapi au dépôt et l’intégrer à la stack Docker Compose existante.

À ce stade :
- Strapi doit démarrer
- l’admin doit être accessible
- Strapi doit être connecté à Postgres
- mais on ne branche pas encore le front Next
- et on ne configure pas encore l’upload des médias (S3/MinIO)

---

## Périmètre (ce qu’on fait)
1. Créer un dossier `cms/` à la racine du repo, contenant un projet Strapi.
2. Configurer Strapi pour utiliser Postgres (service déjà présent dans `docker-compose.yml`).
3. Ajouter un service `strapi` au `docker-compose.yml` :
   - dépend de `postgres`
   - expose un port local (ex: 1337)
   - persiste ce qui doit l’être (si pertinent)
4. Vérifier que :
   - `docker compose up` lance Postgres + MinIO + Next + Strapi
   - on peut créer un compte admin Strapi
   - l’interface admin est accessible depuis le navigateur

---

## Hors scope explicite (ne pas faire)
- Pas de Content Types
- Pas de permissions publiques
- Pas de consommation de l’API côté Next
- Pas de plugin upload S3 / pas de configuration MinIO
- Pas de création de bucket (note : sera traité plus tard avec outils S3)
- Pas de déploiement

---

## Contraintes techniques
- Strapi doit être créé dans `cms/` (Strapi v4 ou v5 selon l’init par défaut, mais rester cohérent).
- Connexion Postgres par variables d’environnement (utiliser `.env` / `.env.example` à la racine ou dans `cms/`).
- `docker-compose.yml` doit rester lisible.
- Ne pas casser `site-statique/` ni son démarrage.

---

## Structure attendue du repo (après v2)
.
├── docker-compose.yml
├── .env.example
├── site-statique/
├── cms/
│   ├── package.json
│   ├── config/
│   ├── src/
│   └── ...
└── docs/

---

## Critères de succès
- `docker compose up` démarre l’ensemble sans erreur
- Strapi est accessible sur `http://localhost:1337/admin`
- Strapi utilise Postgres (pas SQLite)
- Le site statique continue de fonctionner (port 3000)

---

## Tag Git
Après validation :
- commit
- tag : `v2-strapi`
