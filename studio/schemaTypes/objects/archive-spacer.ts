import {defineType} from 'sanity'
import {SquareIcon} from '@sanity/icons/Square'
import {spacerColumnSpanFields} from '../shared/column-span'

export const archiveSpacer = defineType({
  name: 'archiveSpacer',
  title: 'Spacer',
  type: 'object',
  icon: SquareIcon,
  fields: [...spacerColumnSpanFields],
  preview: {
    select: {spanDesktop: 'spanDesktop', spanMobile: 'spanMobile'},
    prepare({spanDesktop, spanMobile}) {
      const mobile = spanMobile ?? spanDesktop
      return {
        title: 'Spacer',
        subtitle: `Desktop ${spanDesktop ?? '—'} / Mobile ${mobile ?? '—'}`,
      }
    },
  },
})
