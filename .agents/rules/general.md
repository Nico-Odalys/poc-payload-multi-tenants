# Règles générales

Ces règles s'appliquent à toutes les interactions IA sur ce projet.

## Langue

- Répondre **en français** par défaut
- Les noms de variables, fonctions, collections et commentaires de code sont **en anglais**
- Les messages de commit sont **en anglais** (convention Git standard)

## Principe de base

- **Lire avant de modifier** : toujours lire un fichier en entier avant d'y apporter des modifications
- **Minimalisme** : ne faire que ce qui est demandé, pas plus
- **Pas de surengineering** : pas de helpers ou d'abstractions pour des opérations uniques
- **Pas de commentaires inutiles** : ne pas ajouter de JSDoc ou commentaires sur du code non modifié

## Workflow

1. Lire les specs concernées dans `specs/` avant d'implémenter une feature
2. Consulter `.agents/rules/` pour les conventions applicables
3. Utiliser `.agents/skills/` comme point de départ pour les tâches récurrentes
4. Vérifier les erreurs TypeScript et Biome après chaque modification

## Gestion des fichiers

- Ne pas créer de fichiers de documentation Markdown sauf si explicitement demandé
- Préférer modifier les fichiers existants plutôt qu'en créer de nouveaux
- Ne jamais supprimer de fichiers sans confirmation explicite

## Sécurité

- Ne jamais committer de secrets ou credentials (`.env` est dans `.gitignore`)
- Valider les entrées utilisateur aux frontières du système (API routes, Server Actions)
- Appliquer l'access control Payload sur toutes les collections
- Pas de `dangerouslySetInnerHTML` sans sanitisation préalable
