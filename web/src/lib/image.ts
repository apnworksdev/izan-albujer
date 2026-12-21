import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url';
import {sanityClient} from './sanity';
import type {SiteSettings} from './types';

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/** Favicon URL from Site settings. SVG stays as the original file; other formats are cropped square. */
export function faviconUrl(favicon?: SiteSettings['favicon'], size = 64) {
  if (!favicon?.asset) return undefined;
  if (favicon.mimeType === 'image/svg+xml') return favicon.url || urlFor(favicon).url();
  return urlFor(favicon).width(size).height(size).fit('crop').url();
}
