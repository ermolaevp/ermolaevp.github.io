type Slide = { src: string; title: string; description: string }

export function initGalleries(root: ParentNode = document): void {
  for (const gallery of root.querySelectorAll<HTMLElement>('[data-gallery]')) {
    if (gallery.dataset.galleryReady) continue
    gallery.dataset.galleryReady = 'true'
    const slides: Slide[] = JSON.parse(
      gallery.querySelector('[data-gallery-items]')?.textContent ?? '[]',
    )
    const dialog = gallery.querySelector<HTMLDialogElement>(
      '[data-gallery-dialog]',
    )!
    const track = gallery.querySelector<HTMLElement>('[data-gallery-track]')!
    const image = gallery.querySelector<HTMLImageElement>(
      '[data-gallery-image]',
    )!
    const title = gallery.querySelector<HTMLElement>('[data-gallery-title]')!
    const description = gallery.querySelector<HTMLElement>(
      '[data-gallery-description]',
    )!
    const counter = gallery.querySelector<HTMLElement>(
      '[data-gallery-counter]',
    )!
    const text = gallery.querySelector<HTMLElement>('[data-gallery-text]')!
    const toggle = gallery.querySelector<HTMLButtonElement>(
      '[data-gallery-toggle]',
    )!
    let current = 0
    let opener: HTMLButtonElement | null = null
    let previousOverflow = ''
    const centerImage = (): void => {
      const frame = image.parentElement!
      frame.scrollLeft = Math.max(
        0,
        (frame.scrollWidth - frame.clientWidth) / 2,
      )
    }
    image.addEventListener('load', centerImage)
    const setCollapsed = (collapsed: boolean): void => {
      text.classList.toggle('is-collapsed', collapsed)
      toggle.setAttribute('aria-expanded', String(!collapsed))
      toggle.textContent =
        (collapsed
          ? toggle.dataset.expandLabel
          : toggle.dataset.collapseLabel) ?? ''
    }
    const show = (index: number): void => {
      current = (index + slides.length) % slides.length
      const slide = slides[current]!
      image.src = slide.src
      image.alt = slide.title
      title.textContent = slide.title
      description.textContent = slide.description
      counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`
      setCollapsed(false)
      requestAnimationFrame(centerImage)
    }
    gallery
      .querySelectorAll<HTMLButtonElement>('[data-gallery-open]')
      .forEach((button) => {
        button.addEventListener('click', () => {
          opener = button
          show(Number(button.dataset.galleryOpen))
          previousOverflow = document.body.style.overflow
          document.body.style.overflow = 'hidden'
          dialog.showModal()
        })
      })
    gallery
      .querySelectorAll<HTMLButtonElement>('[data-gallery-scroll]')
      .forEach((button) => {
        button.addEventListener('click', () => {
          const card = track.querySelector<HTMLElement>('[data-gallery-open]')
          track.scrollBy({
            left:
              Number(button.dataset.galleryScroll) *
              ((card?.getBoundingClientRect().width ?? 320) + 18),
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
              .matches
              ? 'instant'
              : 'smooth',
          })
        })
      })
    gallery
      .querySelector('[data-gallery-previous]')
      ?.addEventListener('click', () => show(current - 1))
    gallery
      .querySelector('[data-gallery-next]')
      ?.addEventListener('click', () => show(current + 1))
    gallery
      .querySelector('[data-gallery-close]')
      ?.addEventListener('click', () => dialog.close())
    toggle.addEventListener('click', () =>
      setCollapsed(toggle.getAttribute('aria-expanded') === 'true'),
    )
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close()
    })
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        show(current + (event.key === 'ArrowRight' ? 1 : -1))
      }
    })
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow
      opener?.focus({ preventScroll: true })
    })
  }
}
