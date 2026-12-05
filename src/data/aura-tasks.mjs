// Задачи продаж шаблона «Аура» и секции, которые их решают.
// Один источник для бокового меню, страниц задач и их оглавления.
// Порядок задач и секций — как в меню демо-магазина.
// `demoPage` — страница демо-магазина, на которой выставлены секции задачи: на секцию ведёт якорь с её именем.
// У секции без якоря ссылка берётся со страницы секции, из поля demoUrl; такие секции перечислены в `noAnchor`.

const DEMO = 'https://aura.themes.kosatka.agency'

/** Секции, у которых в демо-магазине нет якоря: они стоят на страницах шаблона без подписи. */
export const noAnchor = ['favourites-product-list', 'product-breadcrumbs', 'product-details']

export const tasks = [
  {
    slug: 'store-intro',
    title: 'Представить магазин',
    demoPage: `${DEMO}/demo/store-intro`,
    // «Сплит-баннер с иконками» в меню демо-магазина под задачей не стоит: он показан на странице задачи.
    sections: [
      'hero-dynamic-logo',
      'hero-scrolling-title',
      'hero-blur-banner',
      'parallax-text-with-images',
      'brands-marquee',
      'heading-with-inline-images',
      'media-with-text',
      'media-with-text-features',
      'split-video-hero',
      'features-banner',
    ],
  },
  {
    slug: 'show-collections',
    title: 'Показать коллекции',
    demoPage: `${DEMO}/demo/show-collections`,
    // «Список всех коллекций» под задачей пока не стоит: в демо-магазине на его месте секция из невыпущенной версии шаблона.
    sections: ['hero-cards-with-description', 'hero-cards-with-backdrop', 'collection-photo-cards', 'collection-color-links'],
  },
  {
    // У задачи в демо-магазине нет страницы /demo/…: секции показаны на странице коллекции. Адрес задачи выбран для документации.
    slug: 'collection-page',
    title: 'Представить одну коллекцию',
    demoPage: `${DEMO}/collections/vanna-i-telo`,
    sections: ['collection-split-hero', 'collection-products-with-promo', 'collection-photo-cards', 'collection-color-links'],
  },
  {
    slug: 'product-showcase',
    title: 'Помочь выбрать товар',
    demoPage: `${DEMO}/demo/product-showcase`,
    // Обе секции «Промо-баннеры…» показаны на странице задачи. В меню демо-магазина на их месте стоит пункт
    // «Промокарточки товаров» с якорем, которого на странице нет.
    sections: [
      'featured-collections-slider',
      'featured-collections-grid',
      'promo-cards-slider',
      'product-slider',
      'hero-cards-with-backdrop',
      'hero-cards-with-description',
      'split-screen-product-slider',
    ],
  },
  {
    // У задачи в демо-магазине нет страницы /demo/…: секции показаны на карточке товара. Адрес задачи выбран для документации.
    slug: 'product-page',
    title: 'Представить товар в деталях',
    demoPage: `${DEMO}/products/nourishing-balzam-dlya-ruk-balsam-pine-cedar-100111`,
    sections: ['product-details', 'background-video-hero', 'product-slider'],
  },
  {
    slug: 'ingredients-features',
    title: 'Объяснить состав и особенности',
    demoPage: `${DEMO}/demo/ingredients-features`,
    sections: [
      'table-with-image',
      'product-benefits',
      'features-banner',
      'heading-with-inline-images',
      'rich-text',
      'accented-section-heading',
    ],
  },
  {
    slug: 'how-to-use',
    title: 'Показать применение',
    demoPage: `${DEMO}/demo/how-to-use`,
    sections: ['shoppable-video', 'shoppable-image', 'split-video-hero'],
  },
  {
    slug: 'proven-results',
    title: 'Показать эффективность',
    demoPage: `${DEMO}/demo/proven-results`,
    sections: ['before-after', 'mosaic-collage', 'metrics-banner'],
  },
  {
    slug: 'sets-and-bundles',
    title: 'Предложить набор или дополнение',
    demoPage: `${DEMO}/demo/sets-and-bundles`,
    sections: ['shoppable-video', 'buy-together', 'shoppable-image', 'bundle-builder'],
  },
  {
    slug: 'testimonials',
    title: 'Показать опыт покупателей',
    demoPage: `${DEMO}/demo/testimonials`,
    sections: ['testimonials-cards-carousel', 'testimonials-fullwidth-slider', 'testimonials-marquee', 'image-marquee'],
  },
  {
    slug: 'faq',
    title: 'Ответить на вопросы',
    demoPage: `${DEMO}/demo/faq`,
    sections: ['faq-image-accordion', 'faq-accordion'],
  },
  {
    slug: 'special-offers',
    title: 'Сообщить об акции',
    demoPage: `${DEMO}/demo/special-offers`,
    sections: ['multi-text-marquee', 'product-slider', 'buy-together', 'bundle-builder'],
  },
  {
    slug: 'newsletter',
    title: 'Поддерживать связь',
    demoPage: `${DEMO}/demo/newsletter`,
    sections: ['newsletter-signup'],
  },
]
