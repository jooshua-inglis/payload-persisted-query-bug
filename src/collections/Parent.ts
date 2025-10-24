import type { CollectionConfig } from 'payload'

export const Parent: CollectionConfig = {
  slug: 'parent',
  enableQueryPresets: true,
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'good 1',
      type: 'relationship',
      relationTo: 'child',
    },
    {
      name: 'bad 1',
      type: 'relationship',
      relationTo: 'child',
      hasMany: true,
    },
    {
      name: 'bad 2',
      type: 'relationship',
      relationTo: ['child'],
    },
  ],
}
