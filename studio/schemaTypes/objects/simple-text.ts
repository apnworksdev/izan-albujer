import {defineType} from 'sanity'
import {textBlocks} from '../shared/text-blocks'

export const simpleText = defineType({
  name: 'simpleText',
  type: 'array',
  of: [textBlocks([{title: 'Bold', value: 'strong'}])],
})
