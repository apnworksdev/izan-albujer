import {defineArrayMember, defineField, defineType} from 'sanity'
import {ArchiveIcon} from '@sanity/icons/Archive'
import {pageLabelField} from '../shared/page-label'

export const archive = defineType({
  name: 'archive',
  type: 'document',
  icon: ArchiveIcon,
  fields: [
    pageLabelField(
      'Line of text that opens the list of captions on the archive page. Bold is available.',
      'captionsLabel',
    ),
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'archiveMedia'}), defineArrayMember({type: 'archiveSpacer'})],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Archive'}
    },
  },
})
