// Задачи продаж шаблона «Форма» и секции, которые их решают.
// Один источник для бокового меню, страниц задач и их оглавления.
// Порядок задач и секций — как в меню демо-магазина.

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
