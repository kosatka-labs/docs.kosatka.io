// Карта сайта одним файлом sitemap.xml.
// Запуск — после сборки, из npm run build: node scripts/sitemap.mjs dist
// Astro пишет карту двумя файлами: sitemap-index.xml (список карт) и sitemap-0.xml (страницы).
// Страниц на сайте меньше 50 000, список карт не нужен: скрипт собирает один sitemap.xml и убирает оба исходных файла.
// Страница с запретом индексации (метатег robots со словом noindex) в карту не попадает.
// Зависимостей нет. Код выхода 1, если карту собрать не из чего или она вышла пустой.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = process.argv[2]
if (!dist || !existsSync(dist)) {
  console.error('Нужна папка сборки: node scripts/sitemap.mjs dist')
  process.exit(2)
}

const parts = readdirSync(dist).filter((name) => /^sitemap-\d+\.xml$/.test(name))
if (!parts.length) {
  console.error('В сборке нет файлов sitemap-0.xml: карту сайта собрать не из чего')
  process.exit(1)
}

const urls = parts.flatMap((name) => [...readFileSync(join(dist, name), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((found) => found[1]))

// Файл страницы по её адресу: https://сайт/forma/ → dist/forma/index.html
const pageFile = (url) => join(dist, decodeURIComponent(new URL(url).pathname), 'index.html')
const closed = (url) => {
  const file = pageFile(url)
  if (!existsSync(file)) return false
  const html = readFileSync(file, 'utf8')
  const head = html.slice(0, html.indexOf('</head>'))
  return (head.match(/<meta\b[^>]*>/gi) ?? []).some((tag) => /\sname\s*=\s*["']robots["']/i.test(tag) && /noindex/i.test(tag))
}

const open = [...new Set(urls)].filter((url) => !closed(url)).sort()
if (!open.length) {
  console.error('В карте сайта не осталось ни одной страницы')
  process.exit(1)
}

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  open.map((url) => `  <url><loc>${url}</loc></url>\n`).join('') +
  '</urlset>\n'
writeFileSync(join(dist, 'sitemap.xml'), xml)
for (const name of [...parts, 'sitemap-index.xml']) rmSync(join(dist, name), { force: true })

console.log(`Карта сайта: sitemap.xml, страниц ${open.length}; закрытых от индексации и не вошедших в карту: ${urls.length - open.length}`)
