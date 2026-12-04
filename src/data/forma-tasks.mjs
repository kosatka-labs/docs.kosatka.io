// Задачи продаж шаблона «Форма» и секции, которые их решают.
// Один источник для бокового меню, страниц задач и их оглавления.
// Порядок задач и секций — как в меню демо-магазина.

/** Адрес демо-магазина шаблона «Форма». */
const DEMO = 'https://forma.themes.kosatka.agency'

export const tasks = [
  {
    slug: 'show-collections',
    title: 'Представить коллекцию',
    sections: ['promo-card-grid', 'media-banner-carousel', 'promo-with-image'],
  },
  {
    slug: 'product-showcase',
    title: 'Помочь выбрать товар',
    sections: [
      'product-showcase-with-promo-carousel',
      'product-carousel',
      'promo-card-grid',
      'article-carousel',
      'product-carousel-with-images',
      'benefit-grid',
    ],
  },
  { slug: 'ingredients-features', title: 'Объяснить состав', sections: ['promo-with-image', 'faq-with-content'] },
  {
    slug: 'how-to-use',
    title: 'Показать применение',
    sections: ['media-banner-carousel', 'promo-with-image', 'image-carousel'],
  },
  { slug: 'faq', title: 'Ответить на вопросы', sections: ['faq-with-content'] },
  // «Карусель отзывов в две колонки» в меню демо-магазина под задачей не стоит:
  // там она показана на странице «Карусели отзывов».
  {
    slug: 'testimonials',
    title: 'Показать опыт покупателей',
    sections: ['testimonial-carousel', 'testimonial-pair-carousel'],
  },
  { slug: 'sets-and-bundles', title: 'Предложить дополнение', sections: ['product-carousel', 'promo-card-grid'] },
  {
    slug: 'special-offers',
    title: 'Сообщить об акции',
    sections: ['text-marquee', 'media-banner-carousel', 'promo-card-grid'],
  },
  { slug: 'newsletter', title: 'Поддерживать связь', sections: ['newsletter-form-with-image'] },
]

/** Задача по адресу страницы, например `forma/tasks/faq`. У других страниц задачи нет. */
export function taskOfPage(id) {
  const [template, part, slug] = id.split('/')
  if (template !== 'forma' || part !== 'tasks') return undefined
  return tasks.find((task) => task.slug === slug)
}

/** Адрес страницы секции в документации. */
export const sectionId = (section) => `forma/sections/${section}`

// Страница секции в демо-магазине называется как папка секции. Исключения — здесь.
const demoPaths = { 'benefit-grid': 'benefits' }

/** Адрес страницы секции в демо-магазине. */
export const demoUrl = (section) => `${DEMO}/${demoPaths[section] ?? section}`

/** «1 секция», «3 секции», «6 секций». */
export function countSections(count) {
  const tens = count % 100
  const ones = count % 10
  if (tens >= 11 && tens <= 14) return `${count} секций`
  if (ones === 1) return `${count} секция`
  if (ones >= 2 && ones <= 4) return `${count} секции`
  return `${count} секций`
}
