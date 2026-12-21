import {createClient} from '@sanity/client';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET;

/** True on the preview site, which shows Sanity drafts on every request. */
export const isPreview = import.meta.env.PREVIEW === 'true';

if (!projectId || !dataset) {
  throw new Error(
    'Missing PUBLIC_SANITY_PROJECT_ID or PUBLIC_SANITY_DATASET. Copy web/.env.example to web/.env and fill in your Sanity project details.',
  );
}

const token = import.meta.env.SANITY_VIEWER_TOKEN;

if (isPreview && !token) {
  console.warn('PREVIEW=true without SANITY_VIEWER_TOKEN: showing published content only, no drafts.');
}

/** True when the preview includes drafts. */
export const showsDrafts = Boolean(isPreview && token);

export const sanityClient = showsDrafts
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2025-02-19',
      useCdn: false,
      token,
      perspective: 'drafts',
    })
  : createClient({
      projectId,
      dataset,
      apiVersion: '2025-02-19',
      useCdn: false,
    });
