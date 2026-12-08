import { describe, expect, it, vi } from 'vitest'

import { printCv } from './print'

describe('print-goal handling', () => {
  it('tracks the goal before printing', () => {
    const calls: Array<string> = []
    const print = vi.fn(() => calls.push('print'))
    const track = vi.fn(() => calls.push('track'))

    printCv({ print, track })

    expect(track).toHaveBeenCalledOnce()
    expect(print).toHaveBeenCalledOnce()
    expect(calls).toEqual(['track', 'print'])
  })

  it('prints when analytics tracking throws', () => {
    const print = vi.fn()
    const track = vi.fn(() => {
      throw new Error('analytics blocked')
    })

    expect(() => printCv({ print, track })).not.toThrow()
    expect(print).toHaveBeenCalledOnce()
  })
})
