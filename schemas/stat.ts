import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'stat',
  title: 'Statistic',
  type: 'document',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'e.g., "2.4M+", "500+", "40%"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'e.g., "Transfers Coordinated"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Display Location',
      type: 'string',
      options: {
        list: [
          { title: 'Homepage Stats Bar', value: 'homepage' },
          { title: 'About Page', value: 'about' },
          { title: 'Both', value: 'both' },
        ],
      },
      initialValue: 'homepage',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'value',
      subtitle: 'label',
    },
  },
})
