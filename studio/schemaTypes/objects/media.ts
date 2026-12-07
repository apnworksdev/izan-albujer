import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'
import {PlayIcon} from '@sanity/icons/Play'

export const media = defineType({
  name: 'media',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'kind',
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
      type: 'image',
      options: {hotspot: true},
      hidden: ({parent}) => parent?.kind !== 'image',
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (rule) => rule.required().warning('Alt text describes the image.'),
        }),
      ],
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {kind?: string} | undefined
          if (parent?.kind === 'image' && !value?.asset) return 'An image is required'
          return true
        }),
    }),
    defineField({
      name: 'video',
      type: 'file',
      options: {accept: 'video/*'},
      hidden: ({parent}) => parent?.kind !== 'video',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {kind?: string} | undefined
          if (parent?.kind === 'video' && !value?.asset) return 'A video is required'
          return true
        }),
    }),
  ],
  preview: {
    select: {kind: 'kind', image: 'image'},
    prepare({kind, image}) {
      return {
        title: kind === 'video' ? 'Video' : 'Image',
        media: image ?? (kind === 'video' ? PlayIcon : ImageIcon),
      }
    },
  },
})
