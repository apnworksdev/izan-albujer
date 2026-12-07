import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const bio = defineType({
  name: 'bio',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'body',
      type: 'bioText',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Bio'}
    },
  },
})
