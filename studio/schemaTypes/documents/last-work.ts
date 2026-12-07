import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {pageLabelField} from '../shared/page-label'

export const lastWork = defineType({
  name: 'lastWork',
  title: 'Last work',
  type: 'document',
  icon: StarIcon,
  fields: [
    pageLabelField('Line of text that opens the project description on the Last work page. Bold is available.'),
    defineField({
      name: 'project',
      type: 'reference',
      to: [{type: 'project'}],
      description: 'The project shown on the Last work page. Other projects stay in the library.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Last work'}
    },
  },
})
