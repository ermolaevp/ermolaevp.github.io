import { describe, expect, it } from 'vitest'

import { cv, cvJobs } from './cv'

describe('CV content', () => {
  it('uses Product Builder as the headline role in both languages', () => {
    expect(cv.role.ru).toContain('Product Builder')
    expect(cv.role.en).toContain('Product Builder')
  })

  it('preserves the complete employment chronology and dates', () => {
    expect(
      cvJobs.map(({ employer, start, end }) => [employer.ru, start, end]),
    ).toEqual([
      ['Amitable', '2026-03', null],
      ['Зеленый банк', '2020-06', '2026-03'],
      ['Глобус-ИТ', '2019-06', '2020-06'],
      ['Reportix', '2019-02', '2019-05'],
      ['Epicalls', '2017-11', '2018-12'],
      ['Advanced Monitoring', '2013-11', '2017-08'],
      ['Creara', '2011-10', '2013-10'],
      ['Liber', '2010-10', '2011-10'],
      ['Yevart', '2009-10', '2010-05'],
    ])
  })

  it('preserves historical job titles', () => {
    expect(cvJobs.map(({ role }) => [role.ru, role.en])).toEqual([
      [
        'Основатель / Product Owner / Руководитель проекта',
        'Founder / Product Owner / Project Lead',
      ],
      [
        'Frontend-разработчик / Архитектор / Тимлид',
        'Frontend Developer / Architect / Team Lead',
      ],
      [
        'Frontend-разработчик (React, TypeScript)',
        'Frontend Web Developer (React, TypeScript)',
      ],
      [
        'Frontend-разработчик (React, TypeScript)',
        'Frontend Web Developer (React, TypeScript)',
      ],
      [
        'Full-stack разработчик (React, Ruby on Rails)',
        'Full-stack Web Developer (React, Ruby on Rails)',
      ],
      [
        'Full-stack разработчик (React, Ruby on Rails)',
        'Full-stack Web Developer (React, Ruby on Rails)',
      ],
      ['Full-stack разработчик', 'Full-stack Web Developer'],
      ['Full-stack разработчик', 'Full-stack Web Developer'],
      ['Веб-разработчик', 'Web Developer'],
    ])
  })

  it.each(['ru', 'en'] as const)('provides the full resume in %s', (locale) => {
    for (const job of cvJobs) {
      for (const text of [
        job.employer,
        job.role,
        job.location,
        ...job.details,
        ...(job.sections?.flatMap(({ heading, items }) => [
          heading,
          ...items,
        ]) ?? []),
      ]) {
        expect(text[locale].trim()).not.toBe('')
      }
    }
    for (const text of [
      cv.name,
      cv.role,
      cv.education.institution,
      cv.education.field,
      cv.education.qualification,
      ...cv.capabilities,
      ...cv.languages,
    ]) {
      expect(text[locale].trim()).not.toBe('')
    }
    expect(cv.education.year).toBe('2011')
    expect(cv.languages[1]?.[locale]).toContain('B2')
    expect(cv.references).toHaveLength(6)
  })

  it.each(['ru', 'en'] as const)(
    'grounds the %s narrative in product ownership, MVP scope, and AI delivery',
    (locale) => {
      const summary = `${cv.summary.beforeLink[locale]}${cv.summary.linkText[locale]}${cv.summary.afterLink[locale]}`
      const capabilities = cv.capabilities.map((item) => item[locale]).join(' ')
      const amitableJob = cvJobs[0]!
      const amitable = [
        ...amitableJob.details,
        ...(amitableJob.sections?.flatMap(({ heading, items }) => [
          heading,
          ...items,
        ]) ?? []),
      ]
        .map((item) => item[locale])
        .join(' ')

      expect(summary.toLowerCase()).toContain('mvp')
      expect(summary).toContain('B2B SaaS')
      expect(summary).toContain('CRM')

      expect(capabilities).toContain('MVP')
      expect(capabilities).toContain('RBAC')
      expect(capabilities.toLowerCase()).toContain('issue')

      expect(amitable).toContain('RBAC')
      expect(amitable).toContain('Claude')
      for (const term of [
        'ChatGPT',
        'OAuth',
        'MCP',
        'Go',
        'Forgejo',
        'Kubernetes',
        'Hermes',
        'TBD',
      ]) {
        expect(amitable).toContain(term)
      }
    },
  )

  it('retains contacts, education, and references', () => {
    expect(cv.contacts).toContainEqual({
      label: 'Email · pavel@amitable.ru',
      href: 'mailto:pavel@amitable.ru',
    })
    expect(cv.contacts.map(({ href }) => href)).toEqual(
      expect.arrayContaining([
        'https://t.me/ermolaevp',
        'https://github.com/ermolaevp',
      ]),
    )
    expect(cv.education.institution.ru).toContain(
      'Московский авиационный институт',
    )
    expect(cv.references.map((reference) => reference.company.en)).toEqual([
      'Sber',
      'Epicalls',
      'Wynd',
      'Damonmotorcycles',
      'Reportix',
      'Advanced Monitoring',
    ])
  })

  it('keeps all external job links usable', () => {
    const links = [
      ...cv.contacts.filter(({ href }) => href.startsWith('https://')),
      ...cvJobs.flatMap((job) => job.links ?? []),
    ]

    for (const { href } of links) {
      expect(new URL(href).protocol).toBe('https:')
    }
  })
})
