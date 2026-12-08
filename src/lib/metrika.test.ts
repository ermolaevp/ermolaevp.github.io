// @vitest-environment jsdom

import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  createMetrikaController,
  metrikaCounterId,
  metrikaHostname,
  metrikaInitOptions,
} from './metrika'

type TestWindow = Window & {
  disableYaCounter44405575?: boolean
  ym?: {
    (...args: Array<unknown>): void
    a?: Array<Array<unknown>>
    l?: number
  }
}

beforeEach(() => {
  document.head.replaceChildren()
  const target = window as TestWindow
  delete target.ym
  delete target.disableYaCounter44405575
})

describe('Yandex Metrika initialization', () => {
  it('initializes once per page load with Webvisor disabled', () => {
    const controller = createMetrikaController({
      document,
      hostname: metrikaHostname,
      window,
    })

    expect(controller.initialize()).toBe(true)
    expect(controller.initialize()).toBe(false)
    expect(controller.isInitialized()).toBe(true)

    expect(document.querySelectorAll('script')).toHaveLength(1)
    expect(document.querySelector('script')?.src).toBe(
      `https://mc.yandex.ru/metrika/tag.js?id=${metrikaCounterId}`,
    )
    expect((window as TestWindow).ym?.a).toEqual([
      [metrikaCounterId, 'init', metrikaInitOptions],
    ])
    expect(metrikaInitOptions.webvisor).toBe(false)
    expect(metrikaCounterId).toBe(44405575)
  })

  it.each(['localhost', 'amitable.ru', 'www.ermolaevp.github.io'])(
    'does not initialize on %s',
    (hostname) => {
      const controller = createMetrikaController({
        document,
        hostname,
        window,
      })

      expect(controller.initialize()).toBe(false)
      controller.trackPrintGoal()

      expect(document.querySelector('script')).toBeNull()
      expect((window as TestWindow).ym).toBeUndefined()
    },
  )

  it('retains the print_cv goal', () => {
    const controller = createMetrikaController({
      document,
      hostname: metrikaHostname,
      window,
    })

    controller.trackPrintGoal()

    expect((window as TestWindow).ym?.a).toEqual([
      [metrikaCounterId, 'init', metrikaInitOptions],
      [metrikaCounterId, 'reachGoal', 'print_cv'],
    ])
  })

  it('never throws when the counter fails', () => {
    Object.assign(window, {
      ym: vi.fn(() => {
        throw new Error('blocked')
      }),
    })
    const controller = createMetrikaController({
      document,
      hostname: metrikaHostname,
      window,
    })

    expect(() => controller.initialize()).not.toThrow()
    expect(() => controller.trackPrintGoal()).not.toThrow()
  })

  it('does not throw when creating the script fails', () => {
    const brokenDocument = {
      createElement: () => {
        throw new Error('blocked')
      },
      head: { append: () => undefined },
      querySelector: () => null,
    } as unknown as Document
    const controller = createMetrikaController({
      document: brokenDocument,
      hostname: metrikaHostname,
      window,
    })

    expect(() => controller.initialize()).not.toThrow()
  })
})
