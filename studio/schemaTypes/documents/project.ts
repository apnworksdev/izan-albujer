import {defineArrayMember, defineField, defineType} from 'sanity'
import {ProjectsIcon} from '@sanity/icons/Projects'

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: ProjectsIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'media',
      type: 'array',
      of: [defineArrayMember({type: 'media'})],
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
    }),
  ],
  preview: {
    select: {title: 'title', media: 'media.0.image'},
  },
})
