import { initGalleries } from '../lib/gallery'
import { initHireMe } from '../lib/hire-me'
import { buildLanguageUrl } from '../lib/language-url'
import { getMetrikaController } from '../lib/metrika'
import { printCv } from '../lib/print'

const languageLinks = document.querySelectorAll<HTMLAnchorElement>(
  '[data-language-link]',
)

function updateLanguageLinks(): void {
  for (const link of languageLinks) {
    const locale = link.dataset.languageLink

    if (locale === 'ru' || locale === 'en') {
      link.href = buildLanguageUrl(locale, window.location.href)
    }
  }
}

updateLanguageLinks()
window.addEventListener('hashchange', updateLanguageLinks)
window.addEventListener('popstate', updateLanguageLinks)

document
  .querySelector<HTMLButtonElement>('[data-print-cv]')
  ?.addEventListener('click', () => printCv())

getMetrikaController().initialize()

initGalleries()
initHireMe()
