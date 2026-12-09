import { beforeEach, describe, expect, it, vi } from 'vitest'
import { initGalleries } from './gallery'

function mountGallery(): HTMLDialogElement {
  document.body.innerHTML = `<section data-gallery>
    <div data-gallery-track><button data-gallery-open="0">One</button><button data-gallery-open="1">Two</button></div>
    <dialog data-gallery-dialog><button data-gallery-close>Close</button><button data-gallery-previous>Previous</button><button data-gallery-next>Next</button><img data-gallery-image /><h4 data-gallery-title></h4><p data-gallery-description></p><span data-gallery-counter></span><div data-gallery-text></div><button data-gallery-toggle data-collapse-label="Collapse" data-expand-label="More" aria-expanded="true">Collapse</button></dialog>
    <script type="application/json" data-gallery-items>${JSON.stringify([
      { src: '/one.webp', title: 'One', description: 'First description' },
      { src: '/two.webp', title: 'Two', description: 'Second description' },
    ])}</script>
  </section>`
  const dialog = document.querySelector('dialog')!
  dialog.showModal = vi.fn(() => dialog.setAttribute('open', ''))
  dialog.close = vi.fn(() => {
    dialog.removeAttribute('open')
    dialog.dispatchEvent(new Event('close'))
  })
  return dialog
}
function click(selector: string): void {
  document.querySelector<HTMLButtonElement>(selector)!.click()
}

beforeEach(() => {
  document.body.style.overflow = ''
})

describe('experience gallery', () => {
  it('opens the chosen slide, cycles with keys, and restores focus and scrolling on close', () => {
    const dialog = mountGallery()
    document.body.style.overflow = 'auto'
    initGalleries()
    click('[data-gallery-open="1"]')
    expect(dialog.open).toBe(true)
    expect(document.querySelector('[data-gallery-title]')?.textContent).toBe(
      'Two',
    )
    expect(document.body.style.overflow).toBe('hidden')
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    expect(document.querySelector('[data-gallery-title]')?.textContent).toBe(
      'One',
    )
    expect(
      document.querySelector('[data-gallery-image]')?.getAttribute('alt'),
    ).toBe('One')
    click('[data-gallery-close]')
    expect(dialog.open).toBe(false)
    expect(document.body.style.overflow).toBe('auto')
    expect(document.activeElement).toBe(
      document.querySelector('[data-gallery-open="1"]'),
    )
  })
  it('starts expanded, toggles the description, and resets it for the next slide', () => {
    mountGallery()
    initGalleries()
    click('[data-gallery-open="0"]')
    const toggle = document.querySelector('[data-gallery-toggle]')!
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    click('[data-gallery-toggle]')
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(toggle.textContent).toBe('More')
    click('[data-gallery-next]')
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(
      document.querySelector('[data-gallery-description]')?.textContent,
    ).toBe('Second description')
  })
  it('does not install duplicate listeners', () => {
    mountGallery()
    initGalleries()
    initGalleries()
    click('[data-gallery-open="0"]')
    click('[data-gallery-next]')
    expect(document.querySelector('[data-gallery-title]')?.textContent).toBe(
      'Two',
    )
  })
})
