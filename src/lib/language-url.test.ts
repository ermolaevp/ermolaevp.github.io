import { describe, expect, it } from 'vitest'

import { buildLanguageUrl } from './language-url'

describe('language switch URLs', () => {
  it('links Russian to the root and English to the lang query', () => {
    expect(buildLanguageUrl('ru', 'https://ermolaevp.github.io/?lang=en')).toBe(
      '/',
    )
    expect(buildLanguageUrl('en', 'https://ermolaevp.github.io/')).toBe(
      '/?lang=en',
    )
  })

  it('preserves unrelated query parameters and fragments', () => {
    expect(
      buildLanguageUrl(
        'ru',
        'https://ermolaevp.github.io/?utm_source=cv&lang=en#experience',
      ),
    ).toBe('/?utm_source=cv#experience')
    expect(
      buildLanguageUrl(
        'en',
        'https://ermolaevp.github.io/?utm_source=cv#experience',
      ),
    ).toBe('/?utm_source=cv&lang=en#experience')
  })

  it('replaces path, duplicate lang values, and keeps other parameters', () => {
    expect(
      buildLanguageUrl(
        'en',
        'https://ermolaevp.github.io/cv/?lang=ru&lang=en&ref=mail#contacts',
      ),
    ).toBe('/?ref=mail&lang=en#contacts')
    expect(
      buildLanguageUrl(
        'en',
        'https://ermolaevp.github.io/cv/?lang=ru&ref=mail',
      ),
    ).toBe('/?ref=mail&lang=en')
  })

  it('accepts relative URLs and URL objects', () => {
    expect(buildLanguageUrl('en', '/?foo=1')).toBe('/?foo=1&lang=en')
    expect(
      buildLanguageUrl('ru', new URL('https://ermolaevp.github.io/?lang=en')),
    ).toBe('/')
  })
})
