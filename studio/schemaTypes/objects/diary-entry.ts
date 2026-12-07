import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const diaryEntry = defineType({
  name: 'diaryEntry',
  title: 'Entry',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'simpleText',
    }),
    defineField({
      name: 'media',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {date: 'date', media: 'media.image'},
    prepare({date, media}) {
      return {
        title: date || 'Untitled entry',
        subtitle: 'Diary entry',
        media,
      }
    },
  },
})
