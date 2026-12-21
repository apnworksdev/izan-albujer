import type {PortableTextBlock} from '@portabletext/types';
import type {PageLabel} from './label';

export type SocialLink = {
  _key: string;
  label: string;
  url: string;
};

export type ClockSettings = {
  timezone?: string | null;
  city?: string | null;
  country?: string | null;
};

export type SanityColor = {
  hex?: string | null;
};

export type SanityImage = {
  alt?: string;
  hotspot?: {
    x?: number;
    y?: number;
    height?: number;
    width?: number;
  } | null;
  crop?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  } | null;
  asset?: {
    _ref: string;
    _type: 'reference';
  };
  dimensions?: {
    width?: number;
    height?: number;
  } | null;
};

export type SiteSettings = {
  title?: string;
  favicon?: (SanityImage & {
    mimeType?: string | null;
    url?: string | null;
  }) | null;
  description?: string;
  socialLinks?: SocialLink[] | null;
  credits?: PortableTextBlock[] | null;
  clock?: ClockSettings | null;
  accentColor?: SanityColor | null;
  textColor?: SanityColor | null;
};

export type Media = {
  _key?: string;
  kind?: 'image' | 'video';
  image?: SanityImage | null;
  video?: {
    asset?: {
      url?: string;
      mimeType?: string;
      dimensions?: {
        width?: number;
        height?: number;
      } | null;
    } | null;
  } | null;
};

export type DiaryEntry = {
  _key: string;
  date?: string;
  caption?: PortableTextBlock[] | null;
  media?: Media | null;
};

export type Diary = {
  label?: PageLabel;
  entries?: DiaryEntry[] | null;
};

export type Project = {
  description?: string | null;
  media?: Media[] | null;
};

export type LastWork = {
  label?: PageLabel;
  project?: Project | null;
};

export type ArchiveItem = {
  _key: string;
  _type: 'archiveMedia' | 'archiveSpacer';
  spanDesktop?: number | null;
  spanMobile?: number | null;
  alignmentDesktop?: 'bottom' | 'top' | null;
  alignmentMobile?: 'bottom' | 'top' | null;
  caption?: string | null;
  media?: Media | null;
};

export type Archive = {
  label?: PageLabel;
  items?: ArchiveItem[] | null;
};

export type Bio = {
  body?: PortableTextBlock[] | null;
};
