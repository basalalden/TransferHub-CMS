import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'feature',
  title: 'Feature',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Lucide icon name (e.g., "Sparkles", "Zap", "MessageSquare")',
    }),
    defineField({
      name: 'color',
      title: 'Accent Color',
      type: 'string',
      options: {
        list: [
          { title: 'Cyan', value: 'cyan' },
          { title: 'Violet', value: 'violet' },
          { title: 'Emerald', value: 'emerald' },
          { title: 'Amber', value: 'amber' },
          { title: 'Rose', value: 'rose' },
          { title: 'Blue', value: 'blue' },
        ],
      },
    }),
    defineField({
      name: 'benefits',
      title: 'Benefits/Features',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of benefits for this feature',
    }),
    defineField({
      name: 'page',
      title: 'Display Page',
      type: 'string',
      options: {
        list: [
          { title: 'Homepage', value: 'homepage' },
          { title: 'Platform Page', value: 'platform' },
          { title: 'Both', value: 'both' },
        ],
      },
      initialValue: 'both',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})
