// Все секции шаблона «Аура» в его последней выпущенной версии. Из этого файла собирается страница «Все секции».
// Ключ — имя папки секции в шаблоне, оно же адрес страницы секции. Название — `title` из schema.json секции, тег версии `version` ниже, слово в слово.
// Страница секции появляется отдельно, файлом в src/content/docs/aura/sections/: тогда строка секции в списке становится ссылкой.

/** Последняя выпущенная версия шаблона «Аура». По ней сверены секции ниже. */
export const version = '2.0.0'

export const sections = [
  { slug: 'accented-section-heading', title: 'Акцентный заголовок' },
  { slug: 'background-video-hero', title: 'Видеобаннер с заголовком' },
  { slug: 'before-after', title: 'До и после' },
  { slug: 'brands-marquee', title: 'Бегущая лента брендов' },
  { slug: 'bundle-builder', title: 'Конструктор наборов' },
  { slug: 'buy-together', title: 'Комплект товаров' },
  { slug: 'collection-color-links', title: 'Цветные ссылки на коллекции' },
  { slug: 'collection-photo-cards', title: 'Карточки коллекций' },
  { slug: 'collection-products-with-promo', title: 'Товары коллекции с промо-баннером' },
  { slug: 'collection-split-hero', title: 'Главный баннер коллекции' },
  { slug: 'collections-all', title: 'Список всех коллекций' },
  { slug: 'faq-accordion', title: 'Вопросы и ответы' },
  { slug: 'faq-image-accordion', title: 'Вопросы и ответы с изображением' },
  { slug: 'favourites-product-list', title: 'Избранные товары' },
  { slug: 'featured-collections-grid', title: 'Сетка подборок товаров' },
  { slug: 'featured-collections-slider', title: 'Слайдер подборок товаров' },
  { slug: 'features-banner', title: 'Инфоблок с иконками' },
  { slug: 'heading-with-inline-images', title: 'Заголовок с миниатюрами' },
  { slug: 'hero-blur-banner', title: 'Баннер с размытием' },
  { slug: 'hero-cards-with-backdrop', title: 'Промо-баннеры с фоновыми изображениями' },
  { slug: 'hero-cards-with-description', title: 'Промо-баннеры с описанием' },
  { slug: 'hero-dynamic-logo', title: 'Видеобаннер с логотипом' },
  { slug: 'hero-scrolling-title', title: 'Баннер с бегущим заголовком' },
  { slug: 'image-marquee', title: 'Бегущая лента изображений' },
  { slug: 'media-cards-slider', title: 'Слайдер карточек с медиа' },
  { slug: 'media-with-text', title: 'Сплит-баннер с медиа' },
  { slug: 'media-with-text-features', title: 'Сплит-баннер с иконками' },
  { slug: 'metrics-banner', title: 'Инфоблок с метриками' },
  { slug: 'mosaic-collage', title: 'Коллаж с метриками' },
  { slug: 'multi-text-marquee', title: 'Бегущая строка с разными сообщениями' },
  { slug: 'newsletter-signup', title: 'Подписка на рассылку' },
  { slug: 'parallax-text-with-images', title: 'Промоблок с параллаксом' },
  { slug: 'product-benefits', title: 'Преимущества товара' },
  { slug: 'product-breadcrumbs', title: 'Хлебные крошки товара' },
  { slug: 'product-details', title: 'Детальная карточка товара' },
  { slug: 'product-slider', title: 'Карусель товаров' },
  { slug: 'promo-cards-slider', title: 'Слайдер промо-карточек' },
  { slug: 'rich-text', title: 'Текстовый блок с заголовком' },
  { slug: 'section-anchor-heading', title: 'Заголовок секции с якорем' },
  { slug: 'shoppable-image', title: 'Интерактивная фото-витрина' },
  { slug: 'shoppable-video', title: 'Видео-витрина' },
  { slug: 'split-screen-product-slider', title: 'Сплит-слайдер с товарами' },
  { slug: 'split-video-hero', title: 'Сплит-баннер с видео и кнопкой' },
  { slug: 'table-with-image', title: 'Сплит-баннер с таблицей' },
  { slug: 'testimonials-cards-carousel', title: 'Карусель карточек отзывов' },
  { slug: 'testimonials-fullwidth-slider', title: 'Полноразмерный слайдер отзывов' },
  { slug: 'testimonials-marquee', title: 'Бегущая лента отзывов' },
]

/** Секции по алфавиту названий — в таком порядке они стоят на странице «Все секции» и в её оглавлении. */
export const sectionsByTitle = [...sections].sort((a, b) => a.title.localeCompare(b.title, 'ru'))
