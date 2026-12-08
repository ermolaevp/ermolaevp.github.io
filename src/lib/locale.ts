export const locales = ['ru', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'ru'

/**
 * The site selects English only for an exact `lang=en` query parameter.
 * Missing, empty, repeated unsupported, and unknown values keep Russian.
 */
export function resolveLocale(search: string): Locale {
  const params = new URLSearchParams(
    search.startsWith('?') ? search.slice(1) : search,
  )

  return params.getAll('lang').includes('en') ? 'en' : defaultLocale
}
