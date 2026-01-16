import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'integration',
  title: 'EHR Integration',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      description: 'e.g., "Certified App Orchard", "Certified Partner", "Integrated"',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'type',
      title: 'Integration Type',
      type: 'string',
      options: {
        list: [
          { title: 'EHR', value: 'ehr' },
          { title: 'Standard', value: 'standard' },
        ],
      },
      initialValue: 'ehr',
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'status',
      media: 'logo',
    },
  },
})
