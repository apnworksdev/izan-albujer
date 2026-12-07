import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'
import {PlayIcon} from '@sanity/icons/Play'
import {columnSpanFields} from '../shared/column-span'

export const archiveMedia = defineType({
  name: 'archiveMedia',
  title: 'Media',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'media',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
    ...columnSpanFields,
    defineField({
      name: 'alignmentDesktop',
      title: 'Alignment on desktop',
      description: 'Unset items stay on the bottom.',
      type: 'string',
      options: {
        list: [
          {title: 'Bottom', value: 'bottom'},
          {title: 'Top', value: 'top'},
        ],
        layout: 'radio',
      },
      initialValue: 'bottom',
    }),
    defineField({
      name: 'alignmentMobile',
      title: 'Alignment on mobile',
      description: 'Falls back to the desktop alignment when empty.',
      type: 'string',
      options: {
        list: [
          {title: 'Bottom', value: 'bottom'},
          {title: 'Top', value: 'top'},
        ],
        layout: 'radio',
      },
    }),
  ],
  preview: {
    select: {
      caption: 'caption',
      kind: 'media.kind',
      image: 'media.image',
      alignment: 'alignment',
      alignmentDesktop: 'alignmentDesktop',
      alignmentMobile: 'alignmentMobile',
      spanDesktop: 'spanDesktop',
      spanMobile: 'spanMobile',
    },
    prepare({
      caption,
      kind,
      image,
      alignment,
      alignmentDesktop,
      alignmentMobile,
      spanDesktop,
      spanMobile,
    }) {
      const mobile = spanMobile ?? spanDesktop
      const desktopPlace = (alignmentDesktop ?? alignment) === 'top' ? 'top' : 'bottom'
      const mobilePlace =
        alignmentMobile === 'top' || alignmentMobile === 'bottom' ? alignmentMobile : desktopPlace
      const place =
        desktopPlace === 'top' || mobilePlace === 'top' ? ` · ${desktopPlace} / ${mobilePlace}` : ''
      return {
        title: caption || (kind === 'video' ? 'Video' : 'Image'),
        subtitle: `Desktop ${spanDesktop ?? '—'} / Mobile ${mobile ?? '—'}${place}`,
        media: image ?? (kind === 'video' ? PlayIcon : ImageIcon),
      }
    },
  },
})
