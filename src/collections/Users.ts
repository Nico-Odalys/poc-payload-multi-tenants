import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['user'],
      options: [
        { label: 'Super Admin', value: 'super-admin' },
        { label: 'User', value: 'user' },
      ],
      // Seul un super-admin peut modifier les rôles
      access: {
        update: ({ req }) => {
          const user = req.user as any
          return Boolean(user?.roles?.includes('super-admin'))
        },
      },
    },
  ],
}
