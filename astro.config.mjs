import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightSidebarTopics from 'starlight-sidebar-topics'
import starlightThemeNova from 'starlight-theme-nova'

// Девять задач продаж: названия — как в меню демо-магазина.
const tasks = [
  ['show-collections', 'Представить коллекцию'],
  ['product-showcase', 'Помочь выбрать товар'],
  ['ingredients-features', 'Объяснить состав'],
  ['how-to-use', 'Показать применение'],
  ['faq', 'Ответить на вопросы'],
  ['testimonials', 'Показать опыт покупателей'],
  ['sets-and-bundles', 'Предложить дополнение'],
  ['special-offers', 'Сообщить об акции'],
  ['newsletter', 'Поддерживать связь'],
]

// 16 секций, которые выставлены в демо-магазине: по алфавиту, название — из schema.json.
const sections = [
  'image-marquee',
  'text-marquee',
  'faq-with-content',
  'section-heading',
  'image-carousel',
  'media-banner-carousel',
  'testimonial-carousel',
  'testimonial-pair-carousel',
  'article-carousel',
  'product-carousel',
  'product-carousel-with-images',
  'product-showcase-with-promo-carousel',
  'benefit-grid',
  'promo-with-image',
  'promo-card-grid',
  'newsletter-form-with-image',
]

export default defineConfig({
  site: 'https://docs.kosatka.io',
  integrations: [
    starlight({
      title: 'Шаблоны «Косатки»',
      customCss: ['./src/styles/screenshots.css'],
      // Сайт закрыт от поисковиков, пока на нём стоят страницы-заглушки. Эту строку снимают, когда общие страницы написаны.
      // robots.txt сайт не закрывает: поисковик должен дойти до страницы, чтобы увидеть этот запрет.
      head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
      // Заголовок окна, текст и картинка для ссылок, навигационная цепочка — в src/routeData.ts.
      routeMiddleware: './src/routeData.ts',
      locales: {
        root: { label: 'Русский', lang: 'ru' },
      },
      plugins: [
        starlightThemeNova({
          nav: [
            { label: 'Шаблон «Форма»', href: '/forma/' },
            { label: 'Шаблон «Аура»', href: '/aura/' },
          ],
        }),
        starlightSidebarTopics([
          {
            label: 'Шаблон «Форма»',
            link: '/forma/',
            items: [
              { label: 'Обзор шаблона «Форма»', slug: 'forma' },
              {
                label: 'Задачи продаж',
                items: tasks.map(([slug, label]) => ({ label, slug: `forma/tasks/${slug}` })),
              },
              {
                label: 'Секции',
                items: [
                  'forma/sections',
                  'forma/settings',
                  ...sections.map((slug) => `forma/sections/${slug}`),
                ],
              },
              { label: 'История изменений', slug: 'forma/changelog' },
            ],
          },
          {
            label: 'Шаблон «Аура»',
            link: '/aura/',
            items: [{ label: 'Обзор шаблона «Аура»', slug: 'aura' }],
          },
        ]),
      ],
    }),
  ],
})
