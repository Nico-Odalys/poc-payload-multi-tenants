# Règles Biome

Biome remplace ESLint et Prettier sur ce projet. Ne pas installer ESLint ou Prettier.

## Configuration de référence

Fichier `biome.json` à la racine :

```json
{
  "$schema": "https://biomejs.dev/schemas/2.4.16/schema.json",
  "assist": {
    "enabled": true,
    "actions": {
      "source": {
        "organizeImports": "on"
      }
    }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "javascript": {
    "formatter": {
      "quoteStyle": "single",
      "trailingCommas": "all",
      "semicolons": "asNeeded"
    }
  }
}
```

## Commandes

```bash
# Vérifier (linting + formatage)
yarn lint

# Corriger automatiquement
yarn lint:fix

# Formater uniquement
yarn format

# Vérifier le formatage sans modifier
yarn format --check
```

## Règles de style

- **Quotes** : simples (`'`) pour JavaScript/TypeScript
- **Indentation** : 2 espaces (pas de tabulations)
- **Largeur de ligne** : 100 caractères max
- **Virgules finales** : oui (`trailingCommas: "all"`)
- **Point-virgules** : non (`semicolons: "asNeeded"`)
- **Imports** : organisés automatiquement par Biome

## Désactivation ponctuelle d'une règle

```typescript
// biome-ignore lint/suspicious/noExplicitAny: payload internal type
const handler: any = ...
```

## Points d'attention

- Biome ne couvre pas encore 100% des règles ESLint — acceptable pour un POC
- Les règles `recommended` couvrent la majorité des cas courants
- En cas de conflit entre Biome formatter et une convention du projet, Biome a la priorité
