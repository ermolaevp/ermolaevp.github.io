import type { Locale } from './locale'

export const siteUrl = 'https://ermolaevp.github.io'

/**
 * Builds the relative URL for the requested language, keeping every unrelated
 * query parameter and the fragment intact.
 */
export function buildLanguageUrl(
  locale: Locale,
  currentUrl: string | URL,
  baseUrl = siteUrl,
): string {
  const url = new URL(currentUrl, baseUrl)

  url.pathname = '/'
  url.searchParams.delete('lang')

  if (locale === 'en') {
    url.searchParams.set('lang', 'en')
  }

  return `${url.pathname}${url.search}${url.hash}`
}
