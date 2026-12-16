/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PAYMENTS_API?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
