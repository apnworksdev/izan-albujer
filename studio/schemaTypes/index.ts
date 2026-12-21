import {archive} from './documents/archive'
import {bio} from './documents/bio'
import {deployRequest} from './documents/deploy-request'
import {diary} from './documents/diary'
import {lastWork} from './documents/last-work'
import {project} from './documents/project'
import {siteSettings} from './documents/site-settings'
import {archiveMedia} from './objects/archive-media'
import {archiveSpacer} from './objects/archive-spacer'
import {bioText} from './objects/bio-text'
import {diaryEntry} from './objects/diary-entry'
import {media} from './objects/media'
import {simpleText} from './objects/simple-text'

export const schemaTypes = [
  simpleText,
  bioText,
  media,
  diaryEntry,
  archiveMedia,
  archiveSpacer,
  siteSettings,
  diary,
  project,
  lastWork,
  archive,
  bio,
  deployRequest,
]

/** Types whose published changes go live with "Put changes live". */
export const CONTENT_TYPES = ['siteSettings', 'diary', 'lastWork', 'archive', 'bio', 'project']
