export interface Settings {
  primaryColor: string
  fontFamily: string
}

export const FONT_OPTIONS = [
  { label: 'Sans-serif', value: 'sans-serif' },
  { label: 'Serif', value: 'serif' },
  { label: 'Monospace', value: 'monospace' },
  { label: 'Cursif', value: 'cursive' },
] as const

export const COLOR_OPTIONS = [
  { label: 'Vert', value: '#42b983' },
  { label: 'Violet', value: '#8b5cf6' },
  { label: 'Rose', value: '#ec4899' },
  { label: 'Orange', value: '#f97316' },
] as const

export const DEFAULT_SETTINGS: Settings = {
  primaryColor: '#42b983',
  fontFamily: 'sans-serif',
}
