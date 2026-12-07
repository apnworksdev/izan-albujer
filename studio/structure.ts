import type {StructureResolver} from 'sanity/structure'
import {ArchiveIcon} from '@sanity/icons/Archive'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {StarIcon} from '@sanity/icons/Star'
import {UserIcon} from '@sanity/icons/User'

export const SINGLETONS = ['siteSettings', 'diary', 'lastWork', 'archive', 'bio']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site settings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings'),
        ),
      S.listItem()
        .title('Diary')
        .icon(CalendarIcon)
        .child(S.document().schemaType('diary').documentId('diary').title('Diary')),
      S.listItem()
        .title('Last work')
        .icon(StarIcon)
        .child(S.document().schemaType('lastWork').documentId('lastWork').title('Last work')),
      S.listItem()
        .title('Archive')
        .icon(ArchiveIcon)
        .child(S.document().schemaType('archive').documentId('archive').title('Archive')),
      S.listItem()
        .title('Bio')
        .icon(UserIcon)
        .child(S.document().schemaType('bio').documentId('bio').title('Bio')),
      S.divider(),
      S.documentTypeListItem('project').title('Projects').icon(ProjectsIcon),
    ])
