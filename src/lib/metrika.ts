export const metrikaCounterId = 44405575
export const metrikaHostname = 'ermolaevp.github.io'

export const metrikaInitOptions = {
  clickmap: false,
  trackLinks: false,
  accurateTrackBounce: true,
  webvisor: false,
} as const

type Metrika = ((...args: Array<unknown>) => void) & {
  a?: Array<Array<unknown>>
  l?: number
}

export type MetrikaWindow = Window & {
  ym?: Metrika
  disableYaCounter44405575?: boolean
}

type MetrikaControllerOptions = {
  document: Document
  hostname: string
  window: Window
}

export type MetrikaController = {
  initialize: () => boolean
  isInitialized: () => boolean
  trackPrintGoal: () => void
}

export function isMetrikaHostname(hostname: string): boolean {
  return hostname === metrikaHostname
}

export function createMetrikaController({
  document,
  hostname,
  window: targetWindow,
}: MetrikaControllerOptions): MetrikaController {
  let initialized = false

  const initialize = (): boolean => {
    try {
      if (!isMetrikaHostname(hostname) || initialized) {
        return false
      }

      const target = targetWindow as MetrikaWindow
      target.disableYaCounter44405575 = false

      if (!target.ym) {
        const queue: Metrika = (...args) => {
          queue.a ??= []
          queue.a.push(args)
        }
        queue.l = Date.now()
        target.ym = queue
      }

      target.ym(metrikaCounterId, 'init', metrikaInitOptions)
      initialized = true

      if (!document.querySelector('[data-metrika-script]')) {
        const script = document.createElement('script')
        script.async = true
        script.src = `https://mc.yandex.ru/metrika/tag.js?id=${metrikaCounterId}`
        script.dataset.metrikaScript = ''
        document.head.append(script)
      }

      return true
    } catch {
      return false
    }
  }

  const trackPrintGoal = (): void => {
    try {
      if (!isMetrikaHostname(hostname)) {
        return
      }

      initialize()
      const target = targetWindow as MetrikaWindow
      target.ym?.(metrikaCounterId, 'reachGoal', 'print_cv')
    } catch {
      // Analytics failures must never interrupt language selection or printing.
    }
  }

  return {
    initialize,
    isInitialized: () => initialized,
    trackPrintGoal,
  }
}

let defaultController: MetrikaController | null = null

export function getMetrikaController(): MetrikaController {
  defaultController ??= createMetrikaController({
    document,
    hostname: window.location.hostname,
    window,
  })

  return defaultController
}
