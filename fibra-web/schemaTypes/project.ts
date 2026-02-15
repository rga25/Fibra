import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cardAspect',
      title: 'Card Aspect',
      type: 'string',
      options: {
        list: [
          {title: 'Default', value: 'default'},
          {title: 'Medium', value: 'medium'},
          {title: 'Wide', value: 'wide'},
        ],
        layout: 'radio',
      },
      initialValue: 'default',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'portfolioColumn',
      title: 'Portfolio Column',
      type: 'number',
      description: 'Desktop column index (1-3).',
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: 'portfolioOrder',
      title: 'Portfolio Order',
      type: 'number',
      description: 'Order within the selected column.',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'mediaItems',
      title: 'Project Media',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'mediaItem',
          fields: [
            defineField({
              name: 'kind',
              title: 'Kind',
              type: 'string',
              options: {
                list: [
                  {title: 'Image', value: 'image'},
                  {title: 'Video', value: 'video'},
                ],
                layout: 'radio',
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
            }),
            defineField({
              name: 'videoUrl',
              title: 'Video URL',
              type: 'url',
            }),
            defineField({
              name: 'sequence',
              title: 'Sequence',
              type: 'number',
              validation: (rule) => rule.required().integer().min(1),
            }),
            defineField({
              name: 'pairGroup',
              title: 'Pair Group',
              type: 'string',
              description: 'Optional. Use the same value for two items shown side by side.',
            }),
          ],
          preview: {
            select: {title: 'kind', subtitle: 'sequence'},
            prepare(selection) {
              const title = selection.title === 'video' ? 'Video' : 'Image'
              const subtitle =
                typeof selection.subtitle === 'number'
                  ? `Sequence ${selection.subtitle}`
                  : 'No sequence'
              return {title, subtitle}
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
      media: 'coverImage',
    },
  },
})
