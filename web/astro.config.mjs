// @ts-check
import netlify from '@astrojs/netlify';
import {defineConfig} from 'astro/config';
import {loadEnv} from 'vite';
import sanity from '@sanity/astro';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const {PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET} = env;

/**
 * One codebase, two Netlify deploys:
 * - Live site (`production` branch, PREVIEW unset): static HTML built at deploy time.
 *   Content published in Sanity shows up after "Put changes live" in the Studio.
 * - Preview site (`main` branch, PREVIEW=true): every page is rendered on each
 *   request with Sanity drafts, so editors see changes before putting them live.
 */
const isPreview = (env.PREVIEW ?? process.env.PREVIEW) === 'true';

/** @returns {import('astro').AstroIntegration} */
function renderMode() {
  return {
    name: 'izan-render-mode',
    hooks: {
      'astro:route:setup': ({route}) => {
        route.prerender = !isPreview;
      },
    },
  };
}

export default defineConfig({
  devToolbar: {
    enabled: false,
  },
  adapter: isPreview ? netlify() : undefined,
  output: isPreview ? 'server' : 'static',
  integrations: [
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID,
      dataset: PUBLIC_SANITY_DATASET,
      useCdn: false,
    }),
    renderMode(),
  ],
});
