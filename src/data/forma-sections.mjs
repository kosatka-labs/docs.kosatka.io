// Все секции шаблона «Форма» в его последней выпущенной версии. Из этого файла собирается страница «Все секции».
// Ключ — имя папки секции в шаблоне, оно же адрес страницы секции. Название — `title` из schema.json секции, тег версии `version` ниже, слово в слово.
// Страница секции появляется отдельно, файлом в src/content/docs/forma/sections/: тогда строка секции в списке становится ссылкой.

/** Последняя выпущенная версия шаблона «Форма». По ней сверены секции ниже. */
export const version = '1.1.1'

export const sections = [
  { slug: 'article-carousel', title: 'Карусель статей' },
  { slug: 'article-grid', title: 'Сетка статей блога' },
  { slug: 'benefit-grid', title: 'Преимущества' },
  { slug: 'brands', title: 'Каталог брендов' },
  { slug: 'breadcrumbs', title: 'Хлебные крошки' },
  { slug: 'category-grid', title: 'Список категорий' },
  { slug: 'collection-products-with-image', title: 'Товары коллекции с изображением' },
  { slug: 'discount-ladder', title: 'Лестница скидок' },
  { slug: 'faq-grid', title: 'Вопросы и ответы в две колонки' },
  { slug: 'faq-with-content', title: 'Вопросы и ответы с дополнительным блоком' },
  { slug: 'favourite-products-with-image', title: 'Избранные товары с изображением' },
  { slug: 'footer', title: 'Подвал сайта' },
  { slug: 'icon-link-carousel', title: 'Карусель ссылок с иконками' },
  { slug: 'icon-link-grid', title: 'Сетка ссылок с иконками' },
  // Приставка «К-» стоит в schema.json: название переносим как есть.
  { slug: 'image-card-grid', title: 'К-Сетка карточек с изображениями' },
  { slug: 'image-carousel', title: 'Карусель изображений' },
  { slug: 'image-marquee', title: 'Бегущая лента изображений' },
  { slug: 'media-banner-carousel', title: 'Карусель медиабаннеров' },
  { slug: 'multi-text-marquee', title: 'Бегущая строка с разными сообщениями' },
  { slug: 'newsletter-form-with-image', title: 'Форма подписки с изображением' },
  { slug: 'parallax-banner-with-product', title: 'Параллакс-баннер с товаром' },
  { slug: 'parallax-image-banner', title: 'Параллакс-баннер с изображением' },
  { slug: 'product-banner-carousel', title: 'Карусель товаров с фоновыми баннерами' },
  { slug: 'product-carousel', title: 'Карусель товаров' },
  { slug: 'product-carousel-with-images', title: 'Карусель товаров со сменой изображений' },
  { slug: 'product-showcase-with-promo-carousel', title: 'Подборка товаров с промокаруселью' },
  { slug: 'promo-card-grid', title: 'Сетка промокарточек' },
  { slug: 'promo-with-image', title: 'Промоблок с изображением' },
  { slug: 'section-heading', title: 'Заголовок секции' },
  { slug: 'testimonial-carousel', title: 'Карусель отзывов' },
  { slug: 'testimonial-pair-carousel', title: 'Карусель отзывов в две колонки' },
  { slug: 'text-marquee', title: 'Бегущая строка' },
]

/** Секции по алфавиту названий — в таком порядке они стоят на странице «Все секции» и в её оглавлении. */
export const sectionsByTitle = [...sections].sort((a, b) => a.title.localeCompare(b.title, 'ru'))
