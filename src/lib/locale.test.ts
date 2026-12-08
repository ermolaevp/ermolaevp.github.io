import { describe, expect, it } from 'vitest'

import { resolveLocale } from './locale'

describe('language selection', () => {
  it.each([
    ['', 'ru'],
    ['?', 'ru'],
    ['?lang=', 'ru'],
    ['?lang=ru', 'ru'],
    ['?lang=en', 'en'],
    ['?lang=EN', 'ru'],
    ['?lang=de', 'ru'],
    ['?lang=en-US', 'ru'],
    ['?foo=bar', 'ru'],
    ['?foo=bar&lang=en', 'en'],
    ['?lang=en&foo=bar', 'en'],
    ['?lang=en&lang=ru', 'en'],
    ['?lang=ru&lang=en', 'en'],
  ])('selects %s as %s', (search, expected) => {
    expect(resolveLocale(search)).toBe(expected)
  })

  it('ignores browser language and stored preferences', () => {
    expect(resolveLocale('')).toBe('ru')
    expect(resolveLocale('?lang=unsupported')).toBe('ru')
  })
})
