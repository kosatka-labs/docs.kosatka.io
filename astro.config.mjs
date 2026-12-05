import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightSidebarTopics from 'starlight-sidebar-topics'
import { tasks } from './src/data/forma-tasks.mjs'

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
      customCss: ['./src/styles/radius.css', './src/styles/screenshots.css', './src/styles/tasks.css', './src/styles/buttons.css'],
      // Сайт закрыт от поисковиков, пока на нём стоят страницы-заглушки. Эту строку снимают, когда общие страницы написаны.
      // robots.txt сайт не закрывает: поисковик должен дойти до страницы, чтобы увидеть этот запрет.
      head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
      // Заголовок окна, текст и картинка для ссылок, навигационная цепочка — в src/routeData.ts.
      routeMiddleware: './src/routeData.ts',
      components: {
        // Боковое меню: наверху — вкладки шаблонов, ниже — обычное меню Starlight.
        Sidebar: './src/components/Sidebar.astro',
        // Шапка: на месте названия сайта — надпись DOCS. Само название остаётся в поле title выше.
        SiteTitle: './src/components/SiteTitle.astro',
      },
      locales: {
        root: { label: 'Русский', lang: 'ru' },
      },
      plugins: [
        starlightSidebarTopics([
          {
            label: 'Шаблон «Форма»',
            link: '/forma/',
            // Значок вкладки шаблона — из встроенного набора Starlight.
            icon: 'puzzle',
            // Страницы /forma/ в меню нет: на неё ведёт вкладка шаблона.
            items: [
              {
                label: 'Задачи продаж',
                // Девять задач продаж: названия и порядок — в src/data/forma-tasks.mjs.
                items: tasks.map(({ slug, title }) => ({ label: title, slug: `forma/tasks/${slug}` })),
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
            icon: 'sun',
            // Других страниц у шаблона пока нет, поэтому меню под вкладками пустое.
            items: [],
          },
        ]),
      ],
    }),
  ],
})
