import {defineType} from 'sanity'
import {textBlocks} from '../shared/text-blocks'

export const bioText = defineType({
  name: 'bioText',
  type: 'array',
  of: [
    textBlocks([
      {title: 'Bold', value: 'strong'},
      {title: 'Italic', value: 'em'},
    ]),
  ],
})
