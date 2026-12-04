import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      // Картинка для ссылки на страницу в мессенджерах и её описание.
      extend: ({ image }) => z.object({ linkImage: image().optional(), linkImageAlt: z.string().optional() }),
    }),
  }),
  // Подписи поиска: без этого файла Pagefind на Starlight 0.43.2 пишет строку о результатах по-английски.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
}
