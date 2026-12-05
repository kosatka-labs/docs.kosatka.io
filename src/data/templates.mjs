// Шаблоны сайта: «Форма» и «Аура». Один вход к данным шаблона для компонентов, настроек сайта и страниц.
// Данные шаблона лежат в его файлах: <шаблон>-sections.mjs, <шаблон>-tasks.mjs, <шаблон>-demo.mjs.
import * as auraDemo from './aura-demo.mjs'
import * as auraSections from './aura-sections.mjs'
import * as auraTasks from './aura-tasks.mjs'
import * as formaDemo from './forma-demo.mjs'
import * as formaSections from './forma-sections.mjs'
import * as formaTasks from './forma-tasks.mjs'

/** Ключ — первая часть адреса страницы: /forma/… и /aura/…. */
export const templates = {
  forma: {
    slug: 'forma',
    name: 'Форма',
    version: formaSections.version,
    sections: formaSections.sections,
    sectionsByTitle: formaSections.sectionsByTitle,
    tasks: formaTasks.tasks,
    noAnchor: [],
    demoPages: formaDemo.demoPages,
  },
  aura: {
    slug: 'aura',
    name: 'Аура',
    version: auraSections.version,
    sections: auraSections.sections,
    sectionsByTitle: auraSections.sectionsByTitle,
    tasks: auraTasks.tasks,
    noAnchor: auraTasks.noAnchor,
    demoPages: auraDemo.demoPages,
  },
}

/** Шаблон по адресу страницы, например `aura/sections/rich-text`. У страниц вне шаблонов его нет. */
export function templateOfPage(id) {
  return templates[id.split('/')[0]]
}

/** Задача по адресу страницы, например `forma/tasks/faq`. У других страниц задачи нет. */
export function taskOfPage(id) {
  const [, part, slug] = id.split('/')
  if (part !== 'tasks') return undefined
  return templateOfPage(id)?.tasks.find((task) => task.slug === slug)
}

/** Адрес страницы секции в документации. */
export const sectionId = (template, section) => `${template.slug}/sections/${section}`

/**
 * Адрес секции в демо-магазине для страницы задачи.
 * Если у задачи есть своя страница в демо-магазине, а у секции — якорь, ссылка ведёт на якорь на этой странице:
 * одна секция бывает выставлена под двумя задачами. Иначе берётся адрес со страницы секции.
 */
export function demoUrlInTask(template, task, section, ownDemoUrl) {
  if (!task.demoPage || template.noAnchor.includes(section)) return ownDemoUrl
  return `${task.demoPage}#${section}`
}

/** «1 секция», «3 секции», «6 секций». */
export function countSections(count) {
  const tens = count % 100
  const ones = count % 10
  if (tens >= 11 && tens <= 14) return `${count} секций`
  if (ones === 1) return `${count} секция`
  if (ones >= 2 && ones <= 4) return `${count} секции`
  return `${count} секций`
}
