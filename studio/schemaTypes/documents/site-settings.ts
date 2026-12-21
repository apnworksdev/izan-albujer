import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

const timezones = Intl.supportedValuesOf('timeZone').map((zone) => ({
  title: zone,
  value: zone,
}))

type ColorValue = {hex?: string} | undefined

function requireColorPair(field: 'accentColor' | 'textColor') {
  return (value: ColorValue, context: {document?: Record<string, unknown>}) => {
    const otherName = field === 'accentColor' ? 'textColor' : 'accentColor'
    const other = context.document?.[otherName] as ColorValue
    if (Boolean(value?.hex) === Boolean(other?.hex)) return true
    return 'Set both the accent color and the text color'
  }
}

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'favicon',
      type: 'image',
      description: 'Square image shown in the browser tab. PNG or SVG works best.',
      options: {
        accept: 'image/png,image/svg+xml,image/jpeg,image/webp',
      },
    }),
    defineField({
      name: 'description',
      title: 'Services',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'accentColor',
      title: 'Accent color',
      type: 'color',
      description: 'Background for places where text sits on the accent color, such as the bio page.',
      options: {disableAlpha: true},
      validation: (rule) => rule.custom(requireColorPair('accentColor')),
    }),
    defineField({
      name: 'textColor',
      title: 'Text color',
      type: 'color',
      description: 'Text color used on the accent color.',
      options: {disableAlpha: true},
      validation: (rule) => rule.custom(requireColorPair('textColor')),
    }),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              type: 'url',
              validation: (rule) =>
                rule.required().uri({
                  scheme: ['http', 'https', 'mailto', 'tel'],
                }),
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'url'},
          },
        }),
      ],
    }),
    defineField({
      name: 'credits',
      type: 'simpleText',
      description: 'Write [currentYear] where the year should appear. The site replaces it with the current year.',
    }),
    defineField({
      name: 'clock',
      title: 'Clock',
      type: 'object',
      description:
        'Shown on the site as a live clock, for example 20:41:09 pm. Madrid, Spain. The time follows the timezone.',
      fields: [
        defineField({
          name: 'timezone',
          title: 'Timezone',
          type: 'string',
          options: {list: timezones},
        }),
        defineField({
          name: 'city',
          title: 'City',
          type: 'string',
        }),
        defineField({
          name: 'country',
          title: 'Country',
          type: 'string',
        }),
      ],
      validation: (rule) =>
        rule.custom((value: {timezone?: string; city?: string; country?: string} | undefined) => {
          if (!value) return true
          const filled = [value.timezone, value.city, value.country].filter(Boolean).length
          if (filled === 0 || filled === 3) return true
          return 'Add a timezone, city, and country'
        }),
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site settings'}
    },
  },
})
