// Проверка собранных страниц для поиска.
// Запуск после сборки: npm run check:seo, одна страница — npm run check:seo -- --only promo-with-image
// Зависимостей нет: читает готовый HTML из папки сборки. Код выхода 1, если есть ошибки; предупреждения код не меняют.
// Общей картинки сайта для ссылок пока нет: это предупреждение, а не ошибка.
// Пока на месте описания секции стоит заглушка, описания для выдачи нет — тоже предупреждение.
// Карта сайта — один файл sitemap.xml (его собирает scripts/sitemap.mjs). Открытая страница обязана в ней быть,
// страница с запретом индексации (метатег robots со словом noindex) — не должна; о запрете говорит предупреждение.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const dist = process.argv[2]
const onlyAt = process.argv.indexOf('--only')
const only = onlyAt > 0 ? process.argv[onlyAt + 1] : ''
if (!dist || !existsSync(dist)) {
  console.error('Нужна папка сборки: сначала npm run build, затем npm run check:seo')
  process.exit(2)
}

const PLATFORM = 'Яндекс КИТ'
// Любое написание платформы: «Яндекс» или Yandex, затем три буквы K-I-T латиницей или кириллицей в любом регистре.
// По словарю верно одно — «Яндекс КИТ» кириллицей. Буквы К и Т в двух алфавитах на вид одинаковы, поэтому сверяется вся строка.
const PLATFORM_ANY = /(Яндекс|Yandex)[\s.\-]?[KkКк][IiИи][TtТт](?![A-Za-zА-Яа-яЁё])/gi
const RIGHT_PLATFORM = /^Яндекс[ \u00a0]КИТ$/
const wrongPlatform = (text) => (text.match(PLATFORM_ANY) ?? []).filter((found) => !RIGHT_PLATFORM.test(found))
const TITLE_MAX = 90 // длиннее — имя агентства в конце обрежется раньше смысла
const DESCRIPTION_MIN = 80
const DESCRIPTION_MAX = 200
// Страница одной секции: /forma/sections/promo-with-image/. Картинка для ссылок у неё своя — снимок секции.
const SECTION_PAGE = /^\/[^/]+\/sections\/[^/]+\/$/

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return name === '_astro' || name === 'pagefind' ? [] : walk(full)
    return name === 'index.html' ? [full] : []
  })
}

const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')

const attr = (tag, name) => {
  const found = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))
  return found ? decode(found[2] ?? found[3] ?? '') : undefined
}

function parse(file) {
  const source = readFileSync(file, 'utf8')
  const headHtml = source.slice(0, source.indexOf('</head>'))
  const meta = {}
  for (const tag of headHtml.match(/<meta\b[^>]*>/gi) ?? []) {
    const key = attr(tag, 'name') ?? attr(tag, 'property')
    if (key) meta[key] = attr(tag, 'content') ?? ''
  }
  const links = (headHtml.match(/<link\b[^>]*>/gi) ?? []).map((tag) => ({ rel: attr(tag, 'rel'), href: attr(tag, 'href') }))
  const jsonLd = [...source.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
  const mainStart = source.search(/<main\b/i)
  const main = mainStart >= 0 ? source.slice(mainStart, source.indexOf('</main>')) : source
  const text = decode(main.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
  return {
    title: decode((headHtml.match(/<title>([\s\S]*?)<\/title>/i) ?? [])[1] ?? '').trim(),
    meta,
    canonical: links.find((link) => link.rel === 'canonical')?.href,
    sitemapLink: links.find((link) => link.rel === 'sitemap')?.href,
    closed: /noindex/i.test(meta.robots ?? ''),
    icons: links.filter((link) => /icon/.test(link.rel ?? '')).map((link) => link.href),
    jsonLd,
    h1: (source.match(/<h1\b/gi) ?? []).length,
    images: (main.match(/<img\b[^>]*>/gi) ?? []).map((tag) => ({ src: attr(tag, 'src'), alt: attr(tag, 'alt') })),
    // Заглушка «Описание секции готовится»: абзац с классом description-placeholder.
    placeholder: /class="[^"]*\bdescription-placeholder\b/.test(main),
    text,
  }
}

const SITEMAP = 'sitemap.xml'
const sitemap = existsSync(join(dist, SITEMAP)) ? readFileSync(join(dist, SITEMAP), 'utf8') : ''
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : null

const pages = walk(dist)
  .map((file) => ({ url: '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/'), ...parse(file) }))
  .filter((page) => page.url !== '/404/')

const count = (list, pick) => list.reduce((map, item) => map.set(pick(item), (map.get(pick(item)) ?? 0) + 1), new Map())
const titles = count(pages, (page) => page.title)
const descriptions = count(pages, (page) => page.meta.description ?? '')

function check(page) {
  const errors = []
  const warnings = []
  const fail = (text) => errors.push(text)
  const warn = (text) => warnings.push(text)
  const { title, meta } = page
  const description = meta.description ?? ''

  if (!title) fail('нет заголовка окна')
  else {
    if (!title.includes(PLATFORM)) fail(`в заголовке окна нет «${PLATFORM}»`)
    if (titles.get(title) > 1) fail(`заголовок окна повторяется на ${titles.get(title)} страницах`)
    // Длинный заголовок — предупреждение, а не ошибка.
    if (title.length > TITLE_MAX) warn(`заголовок окна длиннее ${TITLE_MAX} знаков: ${title.length}`)
    if (wrongPlatform(title).length) fail(`в заголовке окна платформа названа не по словарю: ${wrongPlatform(title).join(', ')}`)
  }

  if (!description) {
    // У страницы секции описание для выдачи — первые предложения описания секции. Пока его нет, нет и описания для выдачи.
    if (page.placeholder) warn('нет описания для выдачи: на месте описания секции стоит заглушка, описания пока нет')
    else fail('нет описания')
  } else {
    if (descriptions.get(description) > 1) fail(`описание повторяется на ${descriptions.get(description)} страницах`)
    if (description === title) fail('описание совпадает с заголовком окна')
    if (description.length < DESCRIPTION_MIN || description.length > DESCRIPTION_MAX)
      fail(`длина описания ${description.length}, нужно ${DESCRIPTION_MIN}–${DESCRIPTION_MAX}`)
    if (wrongPlatform(description).length) fail(`в описании платформа названа не по словарю: ${wrongPlatform(description).join(', ')}`)
  }

  if (!page.text.includes(PLATFORM)) fail(`в тексте страницы нет «${PLATFORM}»`)
  if (wrongPlatform(page.text).length) fail(`в тексте страницы платформа названа не по словарю: ${[...new Set(wrongPlatform(page.text))].join(', ')}`)
  if (page.h1 !== 1) fail(`заголовков H1: ${page.h1}, нужен один`)
  if (/Заглушка прототипа/.test(page.text)) fail('на странице стоит заглушка прототипа')

  if (!page.canonical) fail('нет канонического адреса')
  else if (meta['og:url'] !== page.canonical) fail('og:url не совпадает с каноническим адресом')
  const listed = page.canonical ? sitemap.includes(`<loc>${page.canonical}</loc>`) : false
  if (page.closed) {
    warn('страница закрыта от индексации (метатег robots: noindex)')
    if (listed) fail('страница закрыта от индексации, но стоит в карте сайта')
  } else if (page.canonical && !listed) fail('страницы нет в карте сайта')

  for (const key of ['og:title', 'og:description', 'og:site_name']) {
    // Текст ссылки берётся из описания: у страницы с заглушкой о нём уже сказано предупреждением.
    if (!meta[key] && !(key === 'og:description' && page.placeholder && !description)) fail(`нет ${key}`)
  }
  if (meta['og:image']) {
    if (!/^https:\/\//.test(meta['og:image'])) fail('og:image — не полный адрес')
    else if (!existsSync(join(dist, new URL(meta['og:image']).pathname))) fail('файла из og:image нет в сборке')
  } else if (SECTION_PAGE.test(page.url)) {
    fail('нет og:image: у страницы секции картинка для ссылок своя, поле linkImage в шапке страницы')
  } else {
    // Остальным видам страниц нужна общая картинка сайта. Её пока нет.
    warn(`нет og:image: общей картинки сайта для ссылок пока нет`)
  }

  let crumbs = false
  for (const block of page.jsonLd) {
    try {
      const data = JSON.parse(block)
      const nodes = Array.isArray(data) ? data : (data['@graph'] ?? [data])
      for (const node of nodes) {
        if (node['@type'] !== 'BreadcrumbList') continue
        crumbs = true
        node.itemListElement.forEach((item, index) => {
          if (item.position !== index + 1) fail('в навигационной цепочке сбит порядок')
          if (!item.name) fail('в навигационной цепочке пустое название')
        })
      }
    } catch {
      fail('разметка JSON-LD не читается')
    }
  }
  // Цепочка нужна страницам второго уровня и глубже: у главной и обзора шаблона она была бы из одного звена.
  const depth = page.url.split('/').filter(Boolean).length
  if (depth > 1 && !crumbs) fail('нет навигационной цепочки (BreadcrumbList)')

  page.images.forEach((image) => {
    if (!image.alt || !image.alt.trim()) fail(`у снимка нет альтернативного текста: ${image.src}`)
  })
  return { errors, warnings }
}

const siteErrors = []
if (robots === null) siteErrors.push('нет robots.txt')
else {
  // Адрес карты в robots.txt — тот же сайт, что в канонических адресах страниц, и файл sitemap.xml.
  const origin = pages.find((page) => page.canonical) ? new URL(pages.find((page) => page.canonical).canonical).origin : ''
  const line = (robots.match(/^Sitemap:\s*(\S+)\s*$/m) ?? [])[1]
  if (!line) siteErrors.push('в robots.txt нет адреса карты сайта')
  else if (line !== `${origin}/${SITEMAP}`) siteErrors.push(`в robots.txt адрес карты сайта ${line}, нужен ${origin}/${SITEMAP}`)
}
if (!sitemap) siteErrors.push(`нет карты сайта ${SITEMAP}: её собирает scripts/sitemap.mjs после сборки`)
for (const name of readdirSync(dist).filter((name) => /^sitemap-.*\.xml$/.test(name))) siteErrors.push(`в сборке остался файл ${name}: карта сайта — один ${SITEMAP}`)
if (/<loc>[^<]*\/404\/?<\/loc>/.test(sitemap)) siteErrors.push('в карте сайта стоит страница 404')
for (const page of pages) {
  if (page.sitemapLink !== `/${SITEMAP}`) {
    siteErrors.push(`в коде страницы ${page.url} ссылка на карту сайта ${page.sitemapLink ?? 'не стоит'}, нужна /${SITEMAP}`)
    break
  }
}
const siteWarnings = []
const icons = pages[0]?.icons ?? []
if (!icons.length) siteErrors.push('в коде страниц нет ссылки на значок сайта')
for (const icon of icons) {
  if (!existsSync(join(dist, icon.replace(/^https?:\/\/[^/]+/, '')))) siteErrors.push(`нет файла значка сайта ${icon}`)
}

const checked = pages.filter((page) => !only || page.url.includes(only))
let failed = 0
let warned = 0
for (const page of checked) {
  const { errors, warnings } = check(page)
  if (errors.length) failed += 1
  if (warnings.length) warned += 1
  console.log(`${errors.length ? 'НЕ ПРОЙДЕНА' : 'пройдена   '}  ${page.url}`)
  errors.forEach((text) => console.log(`             — ${text}`))
  warnings.forEach((text) => console.log(`             · предупреждение: ${text}`))
}
console.log(`\nСайт: ${siteErrors.length ? siteErrors.join('; ') : 'ошибок нет: robots.txt, карта сайта и значок на месте'}`)
siteWarnings.forEach((text) => console.log(`Сайт, предупреждение: ${text}`))
console.log(`Страниц проверено: ${checked.length}, не пройдено: ${failed}, с предупреждениями: ${warned}`)
process.exit(failed || siteErrors.length ? 1 : 0)
