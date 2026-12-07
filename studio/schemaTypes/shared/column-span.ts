import {defineField} from 'sanity'

function spanFields(min: 0 | 1) {
  const spanList = Array.from({length: 5 - min}, (_, index) => {
    const value = min + index
    return {title: String(value), value}
  })

  return [
    defineField({
      name: 'spanDesktop',
      title: 'Columns on desktop',
      ...(min === 0 ? {description: '0 hides the spacer on desktop.'} : {}),
      type: 'number',
      options: {list: spanList, layout: 'radio'},
      initialValue: 1,
      validation: (rule) => rule.required().min(min).max(4),
    }),
    defineField({
      name: 'spanMobile',
      title: 'Columns on mobile',
      description:
        min === 0
          ? '0 hides the spacer on mobile. Empty uses the desktop span.'
          : 'Falls back to the desktop span when empty.',
      type: 'number',
      options: {list: spanList, layout: 'radio'},
      validation: (rule) => rule.min(min).max(4),
    }),
  ]
}

export const columnSpanFields = spanFields(1)

export const spacerColumnSpanFields = spanFields(0)
