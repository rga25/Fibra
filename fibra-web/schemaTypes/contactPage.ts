import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroAlt',
      title: 'Hero Alt',
      type: 'string',
      validation: (rule) => rule.required().min(3).max(120),
    }),
  ],
  preview: {
    select: {
      media: 'heroImage',
      subtitle: 'heroAlt',
    },
    prepare(selection) {
      return {
        title: 'Contact Page',
        subtitle: selection.subtitle || 'No alt text',
        media: selection.media,
      }
    },
  },
})
