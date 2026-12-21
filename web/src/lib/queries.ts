import {defineQuery} from 'groq';

const mediaFields = `
  kind,
  image{
    alt,
    hotspot,
    crop,
    asset,
    "dimensions": asset->metadata.dimensions{width, height}
  },
  video{
    asset->{
      url,
      mimeType,
      "dimensions": metadata.dimensions{width, height}
    }
  }
`;

export const SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0]{
    title,
    favicon{
      asset,
      crop,
      hotspot,
      "mimeType": asset->mimeType,
      "url": asset->url
    },
    description,
    socialLinks[]{
      _key,
      label,
      url
    },
    credits,
    clock{
      timezone,
      city,
      country
    },
    accentColor{hex},
    textColor{hex}
  }
`);

export const DIARY_QUERY = defineQuery(`
  *[_id == "diary"][0]{
    label,
    "entries": entries[]{
      _key,
      date,
      caption,
      media{
        ${mediaFields}
      }
    } | order(date desc)
  }
`);

export const LAST_WORK_QUERY = defineQuery(`
  *[_id == "lastWork"][0]{
    label,
    project->{
      description,
      media[]{
        _key,
        ${mediaFields}
      }
    }
  }
`);

export const ARCHIVE_QUERY = defineQuery(`
  *[_id == "archive"][0]{
    "label": coalesce(label, captionsLabel),
    items[]{
      _key,
      _type,
      spanDesktop,
      spanMobile,
      "alignmentDesktop": coalesce(alignmentDesktop, alignment),
      alignmentMobile,
      caption,
      media{
        ${mediaFields}
      }
    }
  }
`);

export const BIO_QUERY = defineQuery(`
  *[_id == "bio"][0]{
    body
  }
`);
