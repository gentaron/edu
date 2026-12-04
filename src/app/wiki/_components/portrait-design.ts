/** Character snapshots live in EDU. Portrait URLs point to the image repository. */
export interface Portrait {
  src: string
  fallback: string
  generated: boolean
}

export const ASSET_ROOT = "/character-assets/v1"
export const IMAGE_ROOT = "https://raw.githubusercontent.com/gentaron/image/main/"
export const ILLUSTRATED_PORTRAIT_ROOT = IMAGE_ROOT + "pfp/illustrated-v1/"

export function portraitPath(id: string): string {
  return `${IMAGE_ROOT}pfp/v1/${encodeURIComponent(id.slice(0, -2))}/${encodeURIComponent(id)}.svg`
}
