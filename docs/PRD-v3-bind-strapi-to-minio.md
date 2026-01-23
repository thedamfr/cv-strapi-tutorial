# PRD — v3 : Brancher MinIO à Strapi (uploads médias)

## Contexte
Le projet dispose déjà :
- d’une stack Docker fonctionnelle (Postgres, MinIO, Next, Strapi),
- d’un Strapi qui démarre correctement en mode production,
- d’un stockage objet MinIO opérationnel mais encore inutilisé.

À ce stade (v3), l’objectif est de **brancher la gestion des médias de Strapi sur MinIO**, de manière fiable et reproductible.
**Philosophie du projet** : Le docker-compose est conçu pour être **VPS-ready**. Il doit fonctionner à l'identique en local et sur un serveur de production, sans modification. Seul le développement Strapi local (hors Docker) nécessite une configuration différente pour l'accès à MinIO.
---

## Objectif
Configurer Strapi pour que :
- les uploads de médias passent par MinIO (S3 compatible),
- aucun fichier ne soit stocké localement dans le container Strapi,
- un upload depuis l’admin Strapi fonctionne correctement.

Cette étape correspond à **la première utilisation concrète de MinIO** dans le projet.

---

## Périmètre (ce qu’on fait)

1. Installer le provider d’upload S3 pour Strapi.
2. Configurer Strapi pour utiliser MinIO comme backend S3.
3. Créer le bucket MinIO **avec un outil compatible S3** (aws-cli ou s3cmd).
4. Vérifier que les médias uploadés apparaissent bien dans MinIO.
5. Versionner la configuration.

---

## Hors scope explicite (ne pas faire)
- Pas de CDN
- Pas de permissions publiques avancées
- Pas de signature d’URL
- Pas de gestion fine des ACL
- Pas de branchement du front Next sur les médias
- Pas de refactor Docker ou infra
- Pas de Content Types métier

---

## Contraintes techniques importantes

- Le bucket MinIO **ne doit pas** être créé via l’interface ou les outils natifs MinIO.
- Le bucket **doit être créé avec un outil S3** (`aws-cli` ou `s3cmd`).
- Strapi doit utiliser le mode `forcePathStyle` pour MinIO.
- **La configuration doit supporter deux modes** :
  - **Mode développement local** : `npm run develop` en local (hors Docker), accès MinIO via `http://localhost:9000`
  - **Mode production conteneurisé** : Strapi dans Docker Compose, accès MinIO via `http://minio:9000` (réseau Docker interne)
- Le switch entre dev/prod se fait via `NODE_ENV` et l'endpoint S3 doit s'adapter automatiquement.
- **Le docker-compose.yml doit être VPS-ready** : aucune modification ne doit être nécessaire pour déployer la stack sur un VPS. Les seuls changements possibles concernent les variables d'environnement (secrets, domaines, etc.).

---

## Variables d’environnement attendues

Les variables suivantes doivent être utilisées (via `.env` ou équivalent) :

- `AWS_ENDPOINT` : endpoint MinIO (`http://localhost:9000` en dev, `http://minio:9000` en prod)
- `AWS_REGION` : région S3 (ex: `us-east-1`)
- `AWS_BUCKET` : nom du bucket (ex: `strapi-uploads`)
- `AWS_ACCESS_KEY_ID` : clé d'accès MinIO (par défaut : `minioadmin`)
- `AWS_SECRET_ACCESS_KEY` : clé secrète MinIO (par défaut : `minioadmin`)
- `AWS_CDN_URL` (optionnel) : URL publique de base pour les médias

**Important** : 
- En **dev local** : utiliser `http://localhost:9000` comme endpoint
- En **prod Docker** : utiliser `http://minio:9000` comme endpoint
- La config `plugins.ts` doit détecter automatiquement l'environnement via `NODE_ENV`

Aucun secret réel ne doit être commité.

---

## Implémentation attendue

### 1. Strapi
- Installation du provider `@strapi/provider-upload-aws-s3`
- Configuration via `config/plugins.js` (ou équivalent selon la version)
- La config doit être lisible et pédagogique

### 2. MinIO
- Un bucket dédié aux uploads (ex: `strapi-uploads`)
- Bucket créé via outil S3, pas via l’UI MinIO- **Script fourni** : `setup-minio-bucket.sh` à la racine du projet
  - Utilise `s3cmd` pour créer le bucket de manière compatible S3
  - Prend en charge les variables d'environnement ou utilise les valeurs par défaut
  - Usage : `./setup-minio-bucket.sh` (après avoir démarré MinIO avec `docker compose up -d minio`)
  - Prérequis : `s3cmd` doit être installé (`brew install s3cmd` sur macOS)
### 3. Docker Compose
- Les variables S3 doivent être injectées dans le service Strapi
- Aucun nouveau service infra obligatoire (sauf outil ponctuel type aws-cli)

---

## Structure attendue du repo (après v3)

```
.
├── docker-compose.yml
├── .env.example
├── site-statique/
├── cms/
│   ├── config/
│   │   └── plugins.js
│   └── ...
├── docs/
└── README.md
```

---

## Critères de succès

### En mode développement local
- `npm run develop` dans `/cms` démarre Strapi sans erreur
- Upload de média fonctionne et pointe vers `http://localhost:9000`
- Les fichiers sont visibles dans MinIO (console à `http://localhost:9001`)

### En mode production Docker
- `docker compose up` démarre la stack sans erreur
- L'admin Strapi est accessible à `http://localhost:1337/admin`
- Upload de média fonctionne et pointe vers `http://minio:9000` (résolution interne Docker)
- Les fichiers sont visibles dans MinIO
- Aucun média n’est stocké localement dans le container Strapi

---

## Tag Git
Après validation :
- commit
- tag : `v3-strapi-minio`

---

## Note pédagogique
Cette étape met volontairement en évidence un piège courant :
même avec MinIO, Strapi attend un comportement strictement compatible S3.

Ce point devra être expliqué dans l’article comme un apprentissage clé.


## Exemple

Voici le plugin.ts qui fonctionnait sur un autre projet avec un CELLAR en production.
Ici en production et en développement on utilisera le minio du docker-compose

```ts

export default ({ env }) => {
  // Use Cellar only in production (when NODE_ENV is production)
  const useCleverCloudCellar = env('NODE_ENV') === 'production' && env('CELLAR_ADDON_HOST');

  return {
    upload: {
      config: {
        provider: 'aws-s3',
        providerOptions: {
          baseUrl: useCleverCloudCellar
            ? `https://${env('CELLAR_ADDON_HOST')}/${env('AWS_BUCKET', 'gthdf-media')}`
            : env('AWS_CDN_URL'),
          s3Options: {
            credentials: {
              accessKeyId: useCleverCloudCellar 
                ? env('CELLAR_ADDON_KEY_ID')
                : env('AWS_ACCESS_KEY_ID'),
              secretAccessKey: useCleverCloudCellar
                ? env('CELLAR_ADDON_KEY_SECRET')
                : env('AWS_SECRET_ACCESS_KEY'),
            },
            region: env('AWS_REGION', 'us-east-1'),
            endpoint: useCleverCloudCellar
              ? `https://${env('CELLAR_ADDON_HOST')}`
              : env('AWS_ENDPOINT'),
            forcePathStyle: true,
            tls: useCleverCloudCellar ? true : false,
            bucketEndpoint: false,
          },
          params: {
            Bucket: env('AWS_BUCKET', 'gthdf-media'),
          },
        },
        sizeLimit: 10 * 1024 * 1024, // 10MB
        mimeTypes: [
          'image/jpeg',
          'image/png',
          'image/gif',
          'image/svg+xml',
          'image/webp',
          'application/pdf',
          'application/gpx+xml',
          'application/xml',
          'text/xml',
        ],
      },
    },
  };
};
```