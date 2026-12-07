import {defineArrayMember, defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {pageLabelField} from '../shared/page-label'

export const diary = defineType({
  name: 'diary',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    pageLabelField('Line of text shown in the header on the diary page. Bold is available.'),
    defineField({
      name: 'entries',
      type: 'array',
      of: [defineArrayMember({type: 'diaryEntry'})],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Diary'}
    },
  },
})
