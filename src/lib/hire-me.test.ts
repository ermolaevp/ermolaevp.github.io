import { describe, expect, it } from 'vitest'
import {
  buildCalendarDays,
  buildMailto,
  buildSlots,
  initHireMe,
} from './hire-me'

function mountHireMe(locale: 'ru' | 'en' = 'ru'): HTMLElement {
  document.body.innerHTML = `<section
    data-hire-me
    data-hire-me-locale="${locale}"
    data-empty-message="No slots"
  >
    <button data-hire-me-duration="30" aria-pressed="true">30</button>
    <button data-hire-me-duration="60" aria-pressed="false">60</button>
    <div data-hire-me-days></div>
    <div data-hire-me-slots></div>
  </section>`

  return document.querySelector<HTMLElement>('[data-hire-me]')!
}

describe('hire me calendar', () => {
  it('includes seven consecutive days with weekends and holidays across year boundaries', () => {
    const days = buildCalendarDays(new Date('2026-12-28T10:00:00Z'), 'ru')

    expect(days.map((day) => day.key)).toEqual([
      '2026-12-28',
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
      '2027-01-02',
      '2027-01-03',
    ])
    expect(days[0]).toMatchObject({
      weekdayShort: 'пн',
      monthShort: 'дек',
    })
    expect(days.at(-1)).toMatchObject({
      year: 2027,
      dayOfMonth: 3,
      weekdayShort: 'вс',
      monthShort: 'янв',
    })
  })

  it('uses Moscow time to decide which calendar day is today', () => {
    const days = buildCalendarDays(new Date('2026-12-21T21:30:00Z'), 'en')

    expect(days[0]?.key).toBe('2026-12-22')
  })

  it('offers 30-minute and 1-hour slots between 09:00 and 20:00', () => {
    const [day] = buildCalendarDays(new Date('2026-12-21T05:00:00Z'), 'ru')
    const now = new Date('2026-12-21T05:00:00Z')
    const shortSlots = buildSlots(day!, now, 30, 'ru')
    const hourSlots = buildSlots(day!, now, 60, 'ru')

    expect(shortSlots).toHaveLength(22)
    expect(shortSlots[0]).toMatchObject({
      startLabel: '09:00',
      endLabel: '09:30',
    })
    expect(shortSlots.at(-1)).toMatchObject({
      startLabel: '19:30',
      endLabel: '20:00',
    })
    expect(hourSlots).toHaveLength(11)
    expect(hourSlots[0]).toMatchObject({
      startLabel: '09:00',
      endLabel: '10:00',
    })
    expect(hourSlots.at(-1)).toMatchObject({
      startLabel: '19:00',
      endLabel: '20:00',
    })
  })

  it('hides slots that have already started today in Moscow', () => {
    const now = new Date('2026-12-21T07:10:00Z')
    const [day] = buildCalendarDays(now, 'ru')
    const shortSlots = buildSlots(day!, now, 30, 'ru')
    const hourSlots = buildSlots(day!, now, 60, 'ru')

    expect(shortSlots[0]?.startLabel).toBe('10:30')
    expect(shortSlots).toHaveLength(19)
    expect(hourSlots[0]?.startLabel).toBe('11:00')
    expect(hourSlots).toHaveLength(9)
  })

  it('builds localized mailto links with the selected slot', () => {
    const russianLabel = 'пн, 21 декабря 2026, 10:00–11:00 (МСК)'
    const englishLabel = 'Mon, 21 December 2026, 10:00–11:00 (Moscow time)'
    const russian = buildMailto('ru', russianLabel)
    const english = buildMailto('en', englishLabel)

    expect(russian).not.toContain(' ')
    expect(english).not.toContain(' ')
    expect(russian.startsWith('mailto:pavel@amitable.ru?')).toBe(true)

    const russianUrl = new URL(russian)
    const englishUrl = new URL(english)
    expect(russianUrl.searchParams.get('subject')).toBe(
      `собеседование ${russianLabel}`,
    )
    expect(russianUrl.searchParams.get('body')).toBe(
      'компания: \nссылка на zoom: \nтелефон для связи: ',
    )
    expect(englishUrl.searchParams.get('subject')).toBe(
      `interview ${englishLabel}`,
    )
    expect(englishUrl.searchParams.get('body')).toBe(
      'company: \nzoom link: \ncontact phone: ',
    )
  })
})

describe('hire me interactions', () => {
  it('renders days and slots, switches duration, and updates selected day', () => {
    mountHireMe('ru')
    initHireMe(document, () => new Date('2026-12-21T06:10:00Z'))

    const days =
      document.querySelectorAll<HTMLButtonElement>('[data-hire-me-day]')
    expect(days).toHaveLength(7)
    expect(
      document
        .querySelector('[data-hire-me-day="2026-12-21"]')
        ?.getAttribute('aria-pressed'),
    ).toBe('true')

    let slots = document.querySelectorAll<HTMLAnchorElement>('.hire-me__slot')
    expect(slots).toHaveLength(21)
    expect(slots[0]?.textContent).toBe('09:30–10:00')
    expect(new URL(slots[0]!.href).searchParams.get('subject')).toBe(
      'собеседование пн, 21 декабря 2026, 09:30–10:00 (МСК)',
    )

    document
      .querySelector<HTMLButtonElement>('[data-hire-me-duration="60"]')!
      .click()
    slots = document.querySelectorAll<HTMLAnchorElement>('.hire-me__slot')
    expect(slots).toHaveLength(10)
    expect(slots[0]?.textContent).toBe('10:00–11:00')
    expect(slots[slots.length - 1]?.textContent).toBe('19:00–20:00')
    expect(
      document
        .querySelector('[data-hire-me-duration="60"]')
        ?.getAttribute('aria-pressed'),
    ).toBe('true')

    document
      .querySelector<HTMLButtonElement>('[data-hire-me-day="2026-12-22"]')!
      .click()
    slots = document.querySelectorAll<HTMLAnchorElement>('.hire-me__slot')
    expect(slots).toHaveLength(11)
    expect(slots[0]?.textContent).toBe('09:00–10:00')
    expect(new URL(slots[0]!.href).searchParams.get('subject')).toBe(
      'собеседование вт, 22 декабря 2026, 09:00–10:00 (МСК)',
    )
    expect(
      document
        .querySelector('[data-hire-me-day="2026-12-22"]')
        ?.getAttribute('aria-pressed'),
    ).toBe('true')
  })

  it('skips a day with no remaining slots', () => {
    mountHireMe('en')
    initHireMe(document, () => new Date('2026-12-21T17:05:00Z'))

    const today = document.querySelector<HTMLButtonElement>(
      '[data-hire-me-day="2026-12-21"]',
    )!
    const nextDay = document.querySelector<HTMLButtonElement>(
      '[data-hire-me-day="2026-12-22"]',
    )!
    expect(today.disabled).toBe(true)
    expect(nextDay.getAttribute('aria-pressed')).toBe('true')
    expect(document.querySelectorAll('.hire-me__slot')).toHaveLength(22)
  })

  it('shows an empty state when the longer duration has no slots left today', () => {
    mountHireMe('en')
    initHireMe(document, () => new Date('2026-12-21T16:05:00Z'))

    expect(document.querySelectorAll('.hire-me__slot')).toHaveLength(1)
    document
      .querySelector<HTMLButtonElement>('[data-hire-me-duration="60"]')!
      .click()
    expect(document.querySelectorAll('.hire-me__slot')).toHaveLength(0)
    expect(document.querySelector('.hire-me__empty')?.textContent).toBe(
      'No slots',
    )
  })

  it('does not replace slot links after a second initialization', () => {
    mountHireMe('ru')
    initHireMe(document, () => new Date('2026-12-21T06:10:00Z'))
    initHireMe(document, () => new Date('2026-12-21T06:10:00Z'))

    expect(document.querySelectorAll('[data-hire-me-day]')).toHaveLength(7)
    expect(document.querySelectorAll('.hire-me__slot')).toHaveLength(21)
  })
})
