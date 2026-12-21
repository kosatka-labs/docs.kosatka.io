import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightSidebarTopics from 'starlight-sidebar-topics'
import { existsSync } from 'node:fs'
import { metrikaScript } from './src/data/metrika.mjs'
import { templates } from './src/data/templates.mjs'

/**
 * Боковое меню шаблона. Страницы шаблона в меню нет: на неё ведёт вкладка.
 * Задачи продаж — названия и порядок из src/data/<шаблон>-tasks.mjs.
 * Секции — те, у которых есть страница в src/content/docs/<шаблон>/sections/: по алфавиту, название — из schema.json.
 */
function sidebarOf({ slug, tasks, sectionsByTitle }) {
  const withPage = sectionsByTitle.filter((section) =>
    existsSync(new URL(`./src/content/docs/${slug}/sections/${section.slug}.mdx`, import.meta.url)),
  )
  return [
    { label: 'Задачи продаж', items: tasks.map((task) => ({ label: task.title, slug: `${slug}/tasks/${task.slug}` })) },
    {
      label: 'Секции',
      items: [`${slug}/sections`, `${slug}/settings`, ...withPage.map((section) => `${slug}/sections/${section.slug}`)],
    },
    { label: 'История изменений', slug: `${slug}/changelog` },
  ]
}

export default defineConfig({
  site: 'https://docs.kosatka.io',
  integrations: [
    starlight({
      title: 'Шаблоны «Косатки»',
      customCss: [
        './src/styles/colors.css',
        './src/styles/radius.css',
        './src/styles/screenshots.css',
        './src/styles/tasks.css',
        './src/styles/buttons.css',
        './src/styles/changelog.css',
        './src/styles/pagination.css',
        './src/styles/header.css',
        './src/styles/home.css',
      ],
      // Сайт открыт для поисковиков целиком. Если страницу нужно закрыть, запрет ставят в её шапке: поле head, метатег robots со словом noindex.
      // Страница с запретом в карту сайта не попадает — scripts/sitemap.mjs.
      head: [
        // Карта сайта — один файл /sitemap.xml: его после сборки собирает scripts/sitemap.mjs. Без этой строки Starlight ссылается на /sitemap-index.xml.
        { tag: 'link', attrs: { rel: 'sitemap', href: '/sitemap.xml' } },
        // Значок сайта: Starlight сам ставит ссылку на /favicon.svg. Эта строка — запасной ICO для Safari, как советует документация Starlight.
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        // Счётчик Яндекс Метрики. Запасная картинка для браузеров без JavaScript — в src/components/SkipLink.astro.
        { tag: 'script', content: metrikaScript },
      ],
      // Заголовок окна, текст и картинка для ссылок, навигационная цепочка — в src/routeData.ts.
      routeMiddleware: './src/routeData.ts',
      components: {
        // Боковое меню: наверху — вкладки шаблонов, ниже — обычное меню Starlight.
        Sidebar: './src/components/Sidebar.astro',
        // Шапка: на месте названия сайта — надпись DOCS. Само название остаётся в поле title выше.
        SiteTitle: './src/components/SiteTitle.astro',
        // Правая часть шапки: на месте значков соцсетей — кнопка «Главная», на месте списка тем — круглая кнопка с меню.
        SocialIcons: './src/components/SocialIcons.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        // Ссылка «Перейти к содержимому»: следом за ней стоит запасная картинка счётчика Яндекс Метрики.
        SkipLink: './src/components/SkipLink.astro',
        // Заголовок страницы: у страницы секции после названия — «для Яндекс КИТ».
        PageTitle: './src/components/PageTitle.astro',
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
            items: sidebarOf(templates.forma),
          },
          {
            label: 'Шаблон «Аура»',
            link: '/aura/',
            icon: 'sun',
            items: sidebarOf(templates.aura),
          },
        ]),
      ],
    }),
  ],
})
