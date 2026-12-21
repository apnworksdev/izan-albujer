/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly SANITY_STUDIO_PREVIEW_URL?: string
  readonly SANITY_STUDIO_LIVE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
