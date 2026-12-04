// Что страница отдаёт поисковикам и мессенджерам: заголовок окна по виду страницы,
// текст и картинка для ссылок, навигационная цепочка.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { getImage } from 'astro:assets'
import { getEntry } from 'astro:content'
import { sectionsByTitle } from './data/forma-sections.mjs'
import { sectionId, taskOfPage } from './data/forma-tasks.mjs'

const PLATFORM = 'Яндекс КИТ'
const BRAND = '«Косатка»'
const TEMPLATES: Record<string, string> = { forma: 'Форма', aura: 'Аура' }

/** Ширина картинки для ссылок: при такой мессенджеры показывают её крупно. Высота — по пропорциям снимка. */
const LINK_IMAGE_WIDTH = 1200

type Crumb = { name: string; path: string }
type Page = { windowTitle: string; crumbs: Crumb[] }

/**
 * Заголовок окна и навигационная цепочка по адресу страницы. `id` — адрес без косых черт по краям.
 * У секции и задачи продаж «Яндекс КИТ» стоит сразу после названия: длинный заголовок выдача обрезает с конца.
 * Страницы вне шаблонов, например 404, остаются со стандартным заголовком Starlight.
 */
function describe(id: string, title: string): Page | undefined {
  if (id === '') {
    return { windowTitle: `Шаблоны «Форма» и «Аура» для магазина на ${PLATFORM} | ${BRAND}`, crumbs: [] }
  }
  const [templateSlug = '', part, leaf] = id.split('/')
  const template = TEMPLATES[templateSlug]
  if (!template) return undefined
  const ofTemplate = `шаблона «${template}» для ${PLATFORM}`
  const templateCrumb = { name: `Шаблон «${template}»`, path: `/${templateSlug}/` }
  const self = { name: title, path: `/${id}/` }

  if (!part) {
    return { windowTitle: `Обзор шаблона «${template}» для магазина на ${PLATFORM} | ${BRAND}`, crumbs: [templateCrumb] }
  }
  if (part === 'tasks') {
    return { windowTitle: `${title}: секции для ${PLATFORM}, шаблон «${template}» | ${BRAND}`, crumbs: [templateCrumb, self] }
  }
  if (part === 'sections' && leaf) {
    const sections = { name: 'Секции', path: `/${templateSlug}/sections/` }
    return { windowTitle: `${title} для ${PLATFORM} — секция шаблона «${template}» | ${BRAND}`, crumbs: [templateCrumb, sections, self] }
  }
  if (part === 'sections') {
    return { windowTitle: `Все секции ${ofTemplate} | ${BRAND}`, crumbs: [templateCrumb, self] }
  }
  if (part === 'settings') {
    return { windowTitle: `Общие настройки секций ${ofTemplate} | ${BRAND}`, crumbs: [templateCrumb, self] }
  }
  return { windowTitle: `${title} ${ofTemplate} | ${BRAND}`, crumbs: [templateCrumb, self] }
}

export const onRequest = defineRouteMiddleware(async (context) => {
  const { entry, head, id } = context.locals.starlightRoute
  const page = describe(id, entry.data.title)
  if (!page) return
  const { windowTitle, crumbs } = page
  const meta = (property: string) => head.find((tag) => tag.tag === 'meta' && tag.attrs?.property === property)

  // Заголовок окна. Свой заголовок в шапке страницы важнее шаблона.
  const ownTitle = entry.data.head.some((tag) => tag.tag === 'title')
  const titleTag = head.find((tag) => tag.tag === 'title')
  if (titleTag && !ownTitle) titleTag.content = windowTitle

  // Заголовок ссылки в мессенджере: тот же, без имени агентства — оно стоит строкой выше как название сайта.
  const linkTitle = windowTitle.replace(` | ${BRAND}`, '')
  const ogTitle = meta('og:title')
  if (ogTitle?.attrs && !ownTitle) ogTitle.attrs.content = linkTitle

  const ogLocale = meta('og:locale')
  if (ogLocale?.attrs) ogLocale.attrs.content = 'ru_RU'
  const ogType = meta('og:type')
  if (ogType?.attrs && id === '') ogType.attrs.content = 'website'

  // Страница задачи продаж: секции в ней ставит компонент TaskSections, поэтому Starlight не видит их заголовков.
  // Оглавление справа дописываем здесь, по тому же списку секций. У страницы-заглушки ленты секций нет.
  const task = entry.body?.includes('<TaskSections') ? taskOfPage(id) : undefined
  const taskSections = task
    ? await Promise.all(task.sections.map(async (slug) => ({ slug, entry: await getEntry('docs', sectionId(slug)) })))
    : []
  const { toc } = context.locals.starlightRoute
  if (toc) {
    for (const { slug, entry: section } of taskSections) {
      if (section) toc.items.push({ depth: 2, slug, text: section.data.title, children: [] })
    }
    // Страница «Все секции»: список секций ставит компонент AllSections. Оглавление — по тому же списку и в том же порядке.
    if (id === 'forma/sections' && entry.body?.includes('<AllSections')) {
      for (const { slug, title } of sectionsByTitle) toc.items.push({ depth: 2, slug, text: title, children: [] })
    }
  }

  // Картинка для ссылок: снимок из поля `linkImage` страницы, целиком и без полей.
  // У страницы задачи продаж своего снимка нет: берём снимок её первой секции.
  const linkImage = entry.data.linkImage ?? taskSections[0]?.entry?.data.linkImage
  const linkImageAlt = entry.data.linkImage ? entry.data.linkImageAlt : taskSections[0]?.entry?.data.linkImageAlt
  if (linkImage && context.site) {
    const image = await getImage({ src: linkImage, width: LINK_IMAGE_WIDTH, format: 'jpg' })
    const url = new URL(image.src, context.site).href
    const height = Math.round((LINK_IMAGE_WIDTH * linkImage.height) / linkImage.width)
    head.push(
      { tag: 'meta', attrs: { property: 'og:image', content: url } },
      { tag: 'meta', attrs: { property: 'og:image:width', content: String(LINK_IMAGE_WIDTH) } },
      { tag: 'meta', attrs: { property: 'og:image:height', content: String(height) } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: url } },
    )
    if (linkImageAlt) head.push({ tag: 'meta', attrs: { property: 'og:image:alt', content: linkImageAlt } })
  }

  // Разметка для поисковиков. `<` экранируется, чтобы текст не закрыл тег script.
  const jsonLd = (data: object) =>
    head.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      content: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
    })
  if (!context.site) return

  // Название сайта для Google — на главной.
  if (id === '') {
    jsonLd({ '@type': 'WebSite', name: context.locals.starlightRoute.siteTitle, url: new URL('/', context.site).href })
  }
  // Навигационная цепочка: Яндекс и Google читают BreadcrumbList и показывают её в выдаче вместо адреса.
  if (crumbs.length > 1) {
    jsonLd({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: new URL(crumb.path, context.site).href,
      })),
    })
  }
})
