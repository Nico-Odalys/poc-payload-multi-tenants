# poc-cms-multi-tenants

POC démontrant les capacités du plugin multi-tenants de Payload CMS v3 pour la plateforme digitale Magora.

## Contexte

Ce projet est un Proof of Concept (POC) permettant de valider l'architecture multi-tenants avec :

- **Payload CMS v3** intégré nativement dans Next.js (App Router)
- **Plugin `@payloadcms/plugin-multi-tenant`** pour l'isolation des données
- **PostgreSQL sur Neon** comme base de données
- **TypeScript strict** + **Biome** pour la qualité du code

## Stack technique

| Technologie                       | Version | Rôle                             |
| --------------------------------- | ------- | -------------------------------- |
| Next.js                           | 16.2    | Framework fullstack (App Router) |
| Payload CMS                       | v3.x    | CMS headless + backend           |
| `@payloadcms/plugin-multi-tenant` | latest  | Gestion multi-tenants            |
| PostgreSQL (Neon)                 | —       | Base de données                  |
| TypeScript                        | 5.x     | Typage strict                    |
| Biome                             | latest  | Linter + formateur               |
| pnpm                              | ^11     | Gestionnaire de paquets          |

## Commandes essentielles

```bash
# Installation
pnpm install

# Développement
pnpm dev

# Build production
pnpm build

# Linting (Biome)
pnpm lint
# ou avec correction automatique
pnpm lint:fix

# Formatage (Biome)
pnpm format

# Migrations Payload
pnpm payload migrate:create   # Créer une migration
pnpm payload migrate          # Appliquer les migrations

# Générer les types TypeScript Payload
pnpm payload generate:types
```

## Structure du projet (à compléter après initialisation)

```
poc-cms-multi-tenants/
├── app/                    # Next.js App Router
│   ├── (payload)/          # Routes admin Payload
│   └── (frontend)/         # Routes frontend
├── collections/            # Définitions des collections Payload
├── access/                 # Fonctions d'accès control réutilisables
├── plugins/                # Configuration plugins (multi-tenant, etc.)
├── migrations/             # Migrations de base de données Payload
├── specs/                  # Spécifications fonctionnelles et techniques
├── .claude/                # Configuration IA (règles + skills)
│   ├── rules/              # Règles de développement
│   └── skills/             # Recettes step-by-step
├── payload.config.ts       # Configuration Payload CMS
├── biome.json              # Configuration Biome
└── tsconfig.json           # Configuration TypeScript strict
```

## Ressources de référence

Ces URLs contiennent la documentation complète au format LLM-friendly.
Les consulter en priorité avant toute question sur ces frameworks.

- **Next.js 16.2** — https://nextjs.org/docs/llms-full.txt
- **Payload CMS v3** — https://payloadcms.com/llms-full.txt
- **Plugin multi-tenant** — https://github.com/payloadcms/payload/tree/main/packages/plugin-multi-tenant

## Convention de travail IA

- Lire `.claude/rules/` avant toute modification de code
- Consulter `specs/` pour comprendre le périmètre fonctionnel attendu
- Utiliser les `.claude/skills/` comme recettes pour les tâches récurrentes
- Toujours vérifier la cohérence avec le plugin `@payloadcms/plugin-multi-tenant`

## Variables d'environnement attendues

```bash
DATABASE_URI=           # URL de connexion Neon PostgreSQL
PAYLOAD_SECRET=         # Secret de chiffrement Payload (min. 32 chars)
NEXT_PUBLIC_SERVER_URL= # URL publique du serveur (ex: http://localhost:3000)
```
