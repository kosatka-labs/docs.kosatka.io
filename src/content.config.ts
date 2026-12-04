import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: ({ image }) =>
        z.object({
          // Картинка для ссылки на страницу в мессенджерах и её описание.
          linkImage: image().optional(),
          linkImageAlt: z.string().optional(),
          // Страница секции: где секция показана в демо-магазине. Адрес берут кнопка на странице секции и страницы задач.
          demoUrl: z.string().url().optional(),
        }),
    }),
  }),
  // Подписи поиска: без этого файла Pagefind на Starlight 0.43.2 пишет строку о результатах по-английски.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
}
