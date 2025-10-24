import type { CollectionConfig } from 'payload'

export const Child: CollectionConfig = {
  slug: 'child',
  enableQueryPresets: true,
  fields: [
    {
      name: 'title',
      type: 'text',
    },
  ],
}
