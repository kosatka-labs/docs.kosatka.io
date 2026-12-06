// Счётчик Яндекс Метрики. Номер один на весь сайт: его берут код счётчика в шапке страницы (astro.config.mjs)
// и запасная картинка для браузеров без JavaScript (src/components/SkipLink.astro).
export const metrikaId = 114910040

// Адрес, на котором счётчик работает. С локальной копии и с проверочных сборок визиты в статистику не идут.
export const metrikaHost = 'docs.kosatka.io'

// Код счётчика из кабинета Метрики. Изменено одно: код обёрнут в проверку адреса сайта.
export const metrikaScript = `if (location.hostname === '${metrikaHost}') {
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${metrikaId}', 'ym');

    ym(${metrikaId}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
}`
