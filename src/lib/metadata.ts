import { cv } from '../data/cv'
import { siteUrl } from './language-url'
import type { Locale } from './locale'

export type CvMetadata = {
  locale: Locale
  title: string
  description: string
  canonicalUrl: string
  imageUrl: string
  jsonLd: Record<string, unknown>
}

export const portraitUrl = `${siteUrl}/cv/pavel-ermolaev.jpg`

export function getSummaryText(locale: Locale): string {
  const { beforeLink, linkText, afterLink } = cv.summary

  return `${beforeLink[locale]}${linkText[locale]}${afterLink[locale]}`
}

export function buildCvMetadata(locale: Locale): CvMetadata {
  const description = getSummaryText(locale)
  const title =
    locale === 'ru'
      ? `${cv.name.ru} — Product Builder / Технический Product Owner | Резюме`
      : `${cv.name.en} — Product Builder / Technical Product Owner | CV`
  const canonicalUrl = `${siteUrl}/`

  return {
    locale,
    title,
    description,
    canonicalUrl,
    imageUrl: portraitUrl,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: cv.name[locale],
      image: portraitUrl,
      jobTitle: cv.role[locale],
      description,
      url: canonicalUrl,
      email: 'pavel@amitable.ru',
      sameAs: cv.contacts
        .map(({ href }) => href)
        .filter((href) => href.startsWith('https://')),
      knowsAbout: cv.skills,
      knowsLanguage: ['ru', 'en'],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: cv.education.institution[locale],
      },
    },
  }
}

export function buildMetadataBundle(): Record<Locale, CvMetadata> {
  return {
    ru: buildCvMetadata('ru'),
    en: buildCvMetadata('en'),
  }
}
