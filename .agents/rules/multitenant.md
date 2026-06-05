# Règles Multi-tenants

Plugin : `@payloadcms/plugin-multi-tenant`
Documentation : https://payloadcms.com/llms-full.txt (section "Multi-Tenant Plugin")
GitHub : https://github.com/payloadcms/payload/tree/main/packages/plugin-multi-tenant

## Principe fondamental

> Un utilisateur ne peut jamais accéder aux données d'un tenant auquel il n'appartient pas.

Cette règle est non-négociable et doit être appliquée à chaque couche :
1. **Access Control Payload** (couche principale)
2. **Middleware Next.js** (résolution du tenant courant)
3. **Hooks Payload** (injection du tenant à la création)

## Configuration du plugin

```typescript
// payload.config.ts
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

export default buildConfig({
  plugins: [
    multiTenantPlugin({
      collections: {
        posts: true,
        pages: true,
        // ... autres collections à scoper
      },
      tenantsCollection: 'tenants',
      // true si un user peut appartenir à plusieurs tenants
      userHasManyTenants: false,
    }),
  ],
})
```

## Collection `Tenants`

```typescript
// collections/Tenants.ts
export const Tenants: CollectionConfig = {
  slug: 'tenants',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    // Seul un super-admin peut gérer les tenants
    read: ({ req }) => req.user?.role === 'super-admin',
    create: ({ req }) => req.user?.role === 'super-admin',
    update: ({ req }) => req.user?.role === 'super-admin',
    delete: () => false,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'domain', type: 'text' },
    { name: 'active', type: 'checkbox', defaultValue: true },
  ],
}
```

## Résolution du tenant courant

### Par sous-domaine (recommandé)

```typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest): NextResponse {
  const host = req.headers.get('host') ?? ''
  const subdomain = host.split('.')[0]

  const response = NextResponse.next()
  response.headers.set('x-tenant-slug', subdomain)
  return response
}
```

### Par header explicite (développement local)

```typescript
// Pour les tests locaux sans sous-domaine
response.headers.set('x-tenant-slug', req.headers.get('x-tenant-slug') ?? 'default')
```

## Règles de développement

- **Toujours** configurer le plugin avant d'implémenter l'access control manuellement
- **Ne jamais** appeler `payload.find()` sans filtre tenant dans le code serveur
- **Toujours** vérifier que `req.user?.tenant` est défini avant de l'utiliser
- Les collections "globales" (ex : `media`) ne doivent **pas** être ajoutées au plugin
- Un `super-admin` (sans tenant) peut accéder à toutes les données — ce rôle est à
  protéger rigoureusement

## Checklist pour une nouvelle collection scopée

- [ ] Ajoutée dans la config du plugin (`multiTenantPlugin({ collections: { ... } })`)
- [ ] Access control implémenté (voir skill `add-access-control.md`)
- [ ] Régénération des types : `yarn payload generate:types`
- [ ] Migration créée et appliquée : `yarn payload migrate:create && yarn payload migrate`
- [ ] Vérifié qu'un user d'un tenant A ne voit pas les données du tenant B
