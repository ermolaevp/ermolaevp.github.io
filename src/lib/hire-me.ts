import type { Locale } from './locale'

export const HIRE_ME_EMAIL = 'pavel@amitable.ru'
export const MOSCOW_OFFSET_MINUTES = 180
export const CALENDAR_DAYS = 7
export const DAY_START_MINUTES = 9 * 60
export const DAY_END_MINUTES = 20 * 60

export type SlotDuration = 30 | 60

export type CalendarDay = {
  key: string
  year: number
  month: number
  dayOfMonth: number
  weekday: number
  weekdayShort: string
  monthShort: string
}

export type Slot = {
  startMinutes: number
  endMinutes: number
  startLabel: string
  endLabel: string
  timeLabel: string
  label: string
}

const WEEKDAYS_SHORT: Record<Locale, readonly string[]> = {
  ru: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
}

const MONTHS_SHORT: Record<Locale, readonly string[]> = {
  ru: [
    'янв',
    'фев',
    'мар',
    'апр',
    'май',
    'июн',
    'июл',
    'авг',
    'сен',
    'окт',
    'ноя',
    'дек',
  ],
  en: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
}

const MONTHS_LONG: Record<Locale, readonly string[]> = {
  ru: [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
}

const pad = (value: number): string => String(value).padStart(2, '0')

export function formatTime(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

export function moscowDateFromInstant(now: Date): Date {
  const shifted = new Date(now.getTime() + MOSCOW_OFFSET_MINUTES * 60 * 1000)

  return new Date(
    Date.UTC(
      shifted.getUTCFullYear(),
      shifted.getUTCMonth(),
      shifted.getUTCDate(),
      12,
    ),
  )
}

export function buildCalendarDays(now: Date, locale: Locale): CalendarDay[] {
  const start = moscowDateFromInstant(now)
  const days: CalendarDay[] = []

  for (let offset = 0; offset < CALENDAR_DAYS; offset += 1) {
    const date = new Date(start.getTime() + offset * 24 * 60 * 60 * 1000)
    const weekday = date.getUTCDay()

    const year = date.getUTCFullYear()
    const month = date.getUTCMonth() + 1
    const dayOfMonth = date.getUTCDate()

    days.push({
      key: `${year}-${pad(month)}-${pad(dayOfMonth)}`,
      year,
      month,
      dayOfMonth,
      weekday,
      weekdayShort: WEEKDAYS_SHORT[locale][weekday]!,
      monthShort: MONTHS_SHORT[locale][month - 1]!,
    })
  }

  return days
}

export function moscowMinutesToInstant(
  day: CalendarDay,
  minutes: number,
): number {
  return (
    Date.UTC(day.year, day.month - 1, day.dayOfMonth, 0, 0, 0) +
    minutes * 60 * 1000 -
    MOSCOW_OFFSET_MINUTES * 60 * 1000
  )
}

export function formatSlotLabel(
  day: CalendarDay,
  startMinutes: number,
  endMinutes: number,
  locale: Locale,
): string {
  const weekday = WEEKDAYS_SHORT[locale][day.weekday]!
  const month = MONTHS_LONG[locale][day.month - 1]!
  const zone = locale === 'ru' ? 'МСК' : 'Moscow time'

  return `${weekday}, ${day.dayOfMonth} ${month} ${day.year}, ${formatTime(startMinutes)}–${formatTime(endMinutes)} (${zone})`
}

export function buildSlots(
  day: CalendarDay,
  now: Date,
  duration: SlotDuration,
  locale: Locale,
): Slot[] {
  const slots: Slot[] = []

  for (
    let startMinutes = DAY_START_MINUTES;
    startMinutes + duration <= DAY_END_MINUTES;
    startMinutes += duration
  ) {
    if (moscowMinutesToInstant(day, startMinutes) <= now.getTime()) {
      continue
    }

    const endMinutes = startMinutes + duration
    const startLabel = formatTime(startMinutes)
    const endLabel = formatTime(endMinutes)

    slots.push({
      startMinutes,
      endMinutes,
      startLabel,
      endLabel,
      timeLabel: `${startLabel}–${endLabel}`,
      label: formatSlotLabel(day, startMinutes, endMinutes, locale),
    })
  }

  return slots
}

export function buildMailto(locale: Locale, slotLabel: string): string {
  const subject =
    locale === 'ru' ? `собеседование ${slotLabel}` : `interview ${slotLabel}`
  const body =
    locale === 'ru'
      ? 'компания: \nссылка на zoom: \nтелефон для связи: '
      : 'company: \nzoom link: \ncontact phone: '

  return `mailto:${HIRE_ME_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function initHireMeSection(section: HTMLElement, now: Date): void {
  if (section.dataset.hireMeReady) {
    return
  }

  section.dataset.hireMeReady = 'true'
  const locale: Locale = section.dataset.hireMeLocale === 'en' ? 'en' : 'ru'
  const days = buildCalendarDays(now, locale)
  const daysContainer = section.querySelector<HTMLElement>(
    '[data-hire-me-days]',
  )!
  const slotsContainer = section.querySelector<HTMLElement>(
    '[data-hire-me-slots]',
  )!
  const durationButtons = Array.from(
    section.querySelectorAll<HTMLButtonElement>('[data-hire-me-duration]'),
  )
  const availableDays = new Map(
    days.map((day) => [day.key, buildSlots(day, now, 30, locale).length > 0]),
  )
  let duration: SlotDuration = 30
  let selectedKey =
    days.find((day) => availableDays.get(day.key))?.key ?? days[0]?.key ?? ''

  const syncDays = (): void => {
    for (const button of daysContainer.querySelectorAll<HTMLButtonElement>(
      '[data-hire-me-day]',
    )) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.hireMeDay === selectedKey),
      )
    }
  }

  const syncDuration = (): void => {
    for (const button of durationButtons) {
      button.setAttribute(
        'aria-pressed',
        String(Number(button.dataset.hireMeDuration) === duration),
      )
    }
  }

  const renderSlots = (): void => {
    slotsContainer.replaceChildren()
    const selectedDay = days.find((day) => day.key === selectedKey)
    const slots = selectedDay
      ? buildSlots(selectedDay, now, duration, locale)
      : []

    if (slots.length === 0) {
      const message = document.createElement('p')
      message.className = 'hire-me__empty'
      message.textContent = section.dataset.emptyMessage ?? ''
      slotsContainer.append(message)
      return
    }

    for (const slot of slots) {
      const link = document.createElement('a')
      link.className = 'hire-me__slot'
      link.href = buildMailto(locale, slot.label)
      link.dataset.hireMeSlot = slot.startLabel
      link.textContent = slot.timeLabel
      link.setAttribute('aria-label', slot.label)
      slotsContainer.append(link)
    }
  }

  for (const day of days) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'hire-me__day'
    button.dataset.hireMeDay = day.key
    button.setAttribute('aria-pressed', String(day.key === selectedKey))
    button.disabled = !availableDays.get(day.key)

    const weekday = document.createElement('span')
    weekday.className = 'hire-me__weekday'
    weekday.textContent = day.weekdayShort
    const date = document.createElement('strong')
    date.className = 'hire-me__date'
    date.textContent = String(day.dayOfMonth)
    const month = document.createElement('span')
    month.className = 'hire-me__month'
    month.textContent = day.monthShort
    button.append(weekday, date, month)
    button.addEventListener('click', () => {
      selectedKey = day.key
      syncDays()
      renderSlots()
    })
    daysContainer.append(button)
  }

  for (const button of durationButtons) {
    button.addEventListener('click', () => {
      const value = Number(button.dataset.hireMeDuration)

      if (value === 30 || value === 60) {
        duration = value
        syncDuration()
        renderSlots()
      }
    })
  }

  syncDays()
  syncDuration()
  renderSlots()
}

export function initHireMe(
  root: ParentNode = document,
  getNow: () => Date = () => new Date(),
): void {
  const now = getNow()

  for (const section of root.querySelectorAll<HTMLElement>('[data-hire-me]')) {
    initHireMeSection(section, now)
  }
}
