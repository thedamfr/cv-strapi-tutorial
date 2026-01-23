# PRD — v4 : Première connexion Next ↔ Strapi (photo de profil)

## Contexte
Le projet dispose désormais :
- d’un site Next.js statique fonctionnel,
- d’un Strapi opérationnel en production,
- d’un stockage médias branché sur MinIO (S3 compatible).

À ce stade, **aucun contenu Strapi n’est encore consommé par le front**.

La v4 a pour objectif de créer **la première connexion minimale entre Next et Strapi**, en remplaçant **un seul élément visuel** : la photo de profil.

---

## Objectif
Mettre en place :
- un service minimal côté Next pour interroger l’API Strapi,
- un content type `profile` dans Strapi,
- l’affichage de la photo de profil provenant de Strapi dans le site Next.

Tout le reste du site reste **hardcodé**.

---

## Périmètre (ce qu’on fait)

### Côté Strapi
1. Créer un **Single Type** `profile`.
2. Ajouter un champ :
   - `avatar` : Media (single).
3. Configurer les permissions publiques pour permettre la lecture du `profile`.
4. Uploader une image de profil via l’admin.

---

### Côté Next.js

1. Créer un **service minimal** dédié à Strapi (ex: `lib/strapi.ts` ou `services/strapi.ts`).
2. Implémenter une fonction simple permettant de :
   - récupérer le `profile`,
   - extraire l’URL de l’avatar.
3. Remplacer **uniquement** la photo de profil hardcodée par celle venant de Strapi.
4. Gérer un fallback simple si l’API ne répond pas (image par défaut existante).

---

## Hors scope explicite (ne pas faire)
- Pas de CMS-isation du texte
- Pas de gestion avancée des erreurs
- Pas de cache
- Pas de GraphQL
- Pas de pagination
- Pas de refactor global du front
- Pas de Content Types supplémentaires
- Pas de SSR/ISR avancé

---

## Contraintes techniques

- La communication Next ↔ Strapi se fait en **REST**.
- L’URL de Strapi doit être configurable via variable d’environnement (ex: `NEXT_PUBLIC_STRAPI_URL`).
- Le service Strapi doit être **minimal et lisible** (pas de sur-abstraction).
- Le site doit continuer à fonctionner même si Strapi est down.

---

## Structure attendue (après v4)

site-statique/
├── lib/
│ └── strapi.ts
├── components/
│ └── ProfileAvatar.tsx (ou équivalent)
├── pages/ (ou app/)
└── ...


(La structure exacte peut varier, mais un service dédié doit exister.)

---

## Critères de succès

- Le site Next démarre sans erreur.
- Une image uploadée dans Strapi apparaît sur le site.
- Si Strapi est indisponible, l’image hardcodée est affichée.
- Aucun autre contenu n’est encore piloté par le CMS.

---

## Tag Git
Après validation :
- commit
- tag : `v4-avatar`

---

## Note pédagogique
Cette étape a volontairement une portée réduite.

L’objectif est de montrer :
- comment connecter proprement un front à un headless CMS,
- sans transformer immédiatement toute l’application,
- et sans perdre le contrôle sur le rendu.

Les étapes suivantes élargiront progressivement la surface CMS.