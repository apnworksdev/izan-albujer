import {defineArrayMember, defineField} from 'sanity'

export function pageLabelField(description: string, name = 'label') {
  return defineField({
    name,
    title: 'Label',
    type: 'array',
    description,
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{title: 'Normal', value: 'normal'}],
        lists: [],
        marks: {
          decorators: [{title: 'Bold', value: 'strong'}],
          annotations: [],
        },
      }),
    ],
    validation: (rule) => rule.max(1),
  })
}
