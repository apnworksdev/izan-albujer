import {defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

export const deployRequest = defineType({
  name: 'deployRequest',
  title: 'Deploy request',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'requestedAt',
      type: 'datetime',
    }),
  ],
})
