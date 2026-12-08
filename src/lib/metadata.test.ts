import { describe, expect, it } from 'vitest'

import { cv } from '../data/cv'
import { siteUrl } from './language-url'
import {
  buildCvMetadata,
  buildMetadataBundle,
  getSummaryText,
  portraitUrl,
} from './metadata'

describe('localized metadata', () => {
  it('uses Product Builder in both titles and role data', () => {
    expect(buildCvMetadata('ru').title).toContain('Product Builder')
    expect(buildCvMetadata('en').title).toContain('Product Builder')
    expect(cv.role.ru).toContain('Product Builder')
    expect(cv.role.en).toContain('Product Builder')
  })

  it('localizes title, description, and Person structured data', () => {
    const bundle = buildMetadataBundle()

    expect(bundle.ru.title).not.toBe(bundle.en.title)
    expect(bundle.ru.description).not.toBe(bundle.en.description)
    expect(bundle.ru.jsonLd).toMatchObject({
      '@type': 'Person',
      name: 'Павел Ермолаев',
      jobTitle: cv.role.ru,
    })
    expect(bundle.en.jsonLd).toMatchObject({
      '@type': 'Person',
      name: 'Pavel Ermolaev',
      jobTitle: cv.role.en,
    })
    expect(bundle.ru.jsonLd.description).toBe(bundle.ru.description)
    expect(bundle.en.jsonLd.description).toBe(bundle.en.description)
  })

  it('points canonical, social, and portrait URLs at the new domain', () => {
    for (const metadata of Object.values(buildMetadataBundle())) {
      expect(metadata.canonicalUrl).toBe('https://ermolaevp.github.io/')
      expect(metadata.imageUrl).toBe(portraitUrl)
      expect(metadata.imageUrl).toBe(
        'https://ermolaevp.github.io/cv/pavel-ermolaev.jpg',
      )
      expect(metadata.imageUrl.startsWith(siteUrl)).toBe(true)
    }
  })

  it('uses absolute localized Amitable blog URLs', () => {
    expect(cv.summary.blogHref).toEqual({
      ru: 'https://amitable.ru/blog/',
      en: 'https://amitable.ru/en/blog/',
    })
    for (const locale of ['ru', 'en'] as const) {
      expect(cv.summary.blogHref[locale]).toMatch(/^https:\/\//)
      expect(getSummaryText(locale)).toContain(cv.summary.linkText[locale])
    }
  })
})
