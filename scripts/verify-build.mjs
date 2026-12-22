import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { JSDOM } from 'jsdom'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = resolve(root, 'dist')
const indexPath = join(dist, 'index.html')
const portraitPath = join(dist, 'cv', 'pavel-ermolaev.jpg')
const siteUrl = 'https://ermolaevp.github.io'

function read(path) {
  return readFileSync(path, 'utf8')
}

function listFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry)

    return statSync(path).isDirectory() ? listFiles(path) : [path]
  })
}

function parseDocument(html, url) {
  return new JSDOM(html, { runScripts: 'dangerously', url }).window.document
}

function metadataFor(document) {
  const description = document
    .querySelector('meta[name="description"]')
    ?.getAttribute('content')
  const jsonLd = JSON.parse(
    document.getElementById('cv-person-jsonld')?.textContent ?? '{}',
  )

  return {
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    description,
    jsonLd,
    lang: document.documentElement.lang,
    locale: document.documentElement.dataset.locale,
    ogDescription: document
      .querySelector('meta[property="og:description"]')
      ?.getAttribute('content'),
    ogImage: document
      .querySelector('meta[property="og:image"]')
      ?.getAttribute('content'),
    title: document.title,
    twitterTitle: document
      .querySelector('meta[name="twitter:title"]')
      ?.getAttribute('content'),
  }
}

assert.ok(statSync(indexPath).isFile(), 'dist/index.html was not generated')
assert.ok(
  statSync(portraitPath).size > 100_000,
  'dist/cv/pavel-ermolaev.jpg is missing or empty',
)

const html = read(indexPath)
const galleryDocument = new JSDOM(html).window.document
for (const locale of ['ru', 'en']) {
  const gallery = galleryDocument.getElementById(`amitable-gallery-${locale}`)
  assert.ok(gallery, `missing ${locale} gallery`)
  const cards = gallery.querySelectorAll('[data-gallery-open]')
  assert.equal(cards.length, 6, `expected six ${locale} gallery cards`)
  for (const card of cards) {
    const screenshot = card.querySelector('img')
    const src = screenshot?.getAttribute('src')
    assert.ok(src?.startsWith('/cv/amitable/'), 'unexpected gallery asset path')
    assert.ok(
      statSync(join(dist, src)).size > 5000,
      `missing screenshot: ${src}`,
    )
    assert.ok(
      screenshot.getAttribute('alt')?.trim(),
      'missing screenshot alt text',
    )
  }
  const hireMe = galleryDocument.getElementById(`hire-me-${locale}`)
  assert.ok(hireMe, `missing ${locale} hire me component`)
  assert.ok(
    gallery.compareDocumentPosition(hireMe) &
      galleryDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING,
    `${locale} hire me component must follow the gallery`,
  )
  assert.equal(
    hireMe.querySelectorAll('[data-hire-me-duration]').length,
    2,
    `expected two ${locale} duration options`,
  )
  assert.ok(
    hireMe.querySelector('[data-hire-me-days]') &&
      hireMe.querySelector('[data-hire-me-slots]'),
    `missing ${locale} hire me calendar containers`,
  )
}

assert.match(html, /<html[^>]*lang="ru"[^>]*data-locale="ru"/)
assert.match(html, /data-cv-locale="ru"/)
assert.match(html, /data-cv-locale="en"/)
assert.match(html, /href="\/"/)
assert.match(html, /href="\/\?lang=en"/)
assert.match(html, /https:\/\/amitable\.ru\/blog\//)
assert.match(html, /https:\/\/amitable\.ru\/en\/blog\//)
assert.doesNotMatch(html, /\/legal\//)
assert.doesNotMatch(html, /\/pricing\//)

for (const employer of [
  'Amitable',
  'Зеленый банк',
  'Глобус-ИТ',
  'Reportix',
  'Epicalls',
  'Advanced Monitoring',
  'Creara',
  'Liber',
  'Yevart',
]) {
  assert.ok(html.includes(employer), `missing employment entry: ${employer}`)
}

const files = listFiles(dist)
const css = files
  .filter((file) => file.endsWith('.css'))
  .map((file) => read(file))
  .join('\n')
  .replaceAll("'", '')
  .replaceAll('"', '')
const javascript = files
  .filter((file) => file.endsWith('.js'))
  .map((file) => read(file))
  .concat(html)
  .join('\n')
const printCss = css.slice(css.indexOf('@media print'))

assert.ok(printCss.length > 0, 'print styles were not generated')
assert.ok(
  printCss.includes('html[data-locale=ru] [data-cv-locale=en]'),
  'print styles must hide the English translation for Russian',
)
assert.ok(
  printCss.includes('html[data-locale=en] [data-cv-locale=ru]'),
  'print styles must hide the Russian translation for English',
)
assert.ok(
  printCss.includes('.cv-toolbar'),
  'print styles must hide the language and print controls',
)
assert.ok(
  printCss.includes('.hire-me'),
  'print styles must hide the hire me scheduler',
)
assert.ok(css.includes('.cv-portrait'), 'CV portrait styles are missing')

assert.ok(javascript.includes('44405575'), 'Metrika counter is not bundled')
assert.ok(
  javascript.includes('ermolaevp.github.io'),
  'Metrika host guard is not bundled',
)
assert.ok(javascript.includes('webvisor'), 'Metrika options are not bundled')
assert.ok(javascript.includes('print_cv'), 'print_cv goal is not bundled')
assert.ok(
  javascript.includes('собеседование'),
  'hire me email template is not bundled',
)

const russian = metadataFor(parseDocument(html, 'https://ermolaevp.github.io/'))
assert.equal(russian.lang, 'ru')
assert.equal(russian.locale, 'ru')
assert.match(russian.title, /Павел Ермолаев/)
assert.match(russian.title, /Product Builder/)
assert.match(russian.description, /B2B/)
assert.match(russian.jsonLd.jobTitle, /Product Builder/)
assert.equal(russian.jsonLd.name, 'Павел Ермолаев')
assert.equal(russian.canonical, `${siteUrl}/`)
assert.equal(russian.ogImage, `${siteUrl}/cv/pavel-ermolaev.jpg`)
assert.equal(russian.twitterTitle, russian.title)
assert.equal(russian.ogDescription, russian.description)

const english = metadataFor(
  parseDocument(html, 'https://ermolaevp.github.io/?lang=en'),
)
assert.equal(english.lang, 'en')
assert.equal(english.locale, 'en')
assert.match(english.title, /Pavel Ermolaev/)
assert.match(english.title, /Product Builder/)
assert.match(english.description, /B2B/)
assert.match(english.jsonLd.jobTitle, /Product Builder/)
assert.equal(english.jsonLd.name, 'Pavel Ermolaev')
assert.equal(english.canonical, `${siteUrl}/`)
assert.notEqual(english.title, russian.title)
assert.notEqual(english.description, russian.description)
assert.equal(english.twitterTitle, english.title)
assert.equal(english.ogDescription, english.description)

for (const search of ['', '?lang=', '?lang=ru', '?lang=de', '?lang=EN']) {
  const document = parseDocument(html, `https://ermolaevp.github.io/${search}`)
  assert.equal(
    document.documentElement.lang,
    'ru',
    `expected Russian for ${search || 'no query'}`,
  )
}

console.log('Standalone CV build verification passed.')
