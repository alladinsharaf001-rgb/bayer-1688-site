# SEO-документация сайта «Свой человек в Китае» (байер 1688)

Сайт опубликован на GitHub Pages как project site:

`https://alladinsharaf001-rgb.github.io/bayer-1688-site/`

Базовый URL без завершающего слэша:

`https://alladinsharaf001-rgb.github.io/bayer-1688-site`

Лендинг чек-листа: `https://alladinsharaf001-rgb.github.io/bayer-1688-site/proverka-postavshchika-1688/`

Внутренние ссылки и файлы сделаны относительными, чтобы работать под путём `/bayer-1688-site/`. Canonical, Open Graph, JSON-LD, `sitemap.xml`, `rss.xml` и строка Sitemap в `robots.txt` уже содержат абсолютные адреса этого хоста.

## 1. Карта ключевых кластеров по страницам

| Страница | Основной кластер (Яндекс / Google) | Вторичные ключи | JSON-LD |
|---|---|---|---|
| `/` (`index.html`) | байер 1688, поиск поставщика в Китае | посредник 1688, закупка из Китая для селлеров WB и Ozon, выкуп с 1688 без переплаты | `ProfessionalService` + `OfferCatalog`, `FAQPage` |
| `/services.html` | услуги байера 1688 цены, поиск фабрик на 1688 | сколько стоит поиск поставщика в Китае, торг с китайцами 1688, крупная закупка Китай | `Service` + `Offer` (RUB), `BreadcrumbList` |
| `/warehouse.html` | склад и консолидация груза в Китае | приёмка товара в Китае без доставки, проверка партии на складе в Китае, объединение грузов 1688 | `Service` + `Offer` (RUB), `BreadcrumbList` |
| `/checklist.html` | проверка поставщика 1688 самостоятельно | чек-лист проверки фабрики 1688, красные флаги 1688, как отличить фабрику от перекупа | `Product` (890 RUB), `FAQPage`, `BreadcrumbList` |
| `/proverka-postavshchika-1688/` | чек-лист проверки поставщика на 1688 | проверка фабрики 1688 перед оплатой | `Product`, `FAQPage` |
| `/blog/index.html` | блог о закупках на 1688 | статьи для селлеров WB и Ozon о Китае, гайды по 1688 | `BreadcrumbList` |
| `/blog/pereplata-25-40-na-zakupke-1688.html` | почему селлеры переплачивают на закупке из Китая | маржа WB Ozon закупка Китай, ошибки при выкупе 1688 | `Article`, `BreadcrumbList` |
| `/blog/kak-otlichit-fabriku-ot-perekupa-1688.html` | как отличить фабрику от перекупа на 1688 | признаки фабрики 1688, проверка продавца 1688 | `Article`, `BreadcrumbList` |
| `/blog/torg-na-1688-i-snizhenie-moq.html` | как торговаться с китайцами на 1688 | снижение MOQ на 1688, переписка с фабрикой Китай | `Article`, `BreadcrumbList` |

## 2. Техническое SEO (уже реализовано)

- Уникальные `<title>` и `<meta name="description">` на каждой странице.
- Чистая иерархия `H1 → H2 → H3` (строго один `H1` на страницу).
- Canonical на всех страницах указывает на адрес GitHub Pages этого репозитория. На страницах блога canonical указывает на наш сайт; при наличии ссылки на Дзен выводится блок «Оригинал на Дзене».
- Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) и Twitter Cards.
- Микроразметка Schema.org JSON-LD.
- `robots.txt` закрывает оферту и политику конфиденциальности, указан `Sitemap`. `sitemap.xml` и `rss.xml` используют абсолютные URL Pages.
- Скорость: без тяжёлых фреймворков; фото в WebP.
- Файл `.nojekyll` отключает обработку Jekyll на GitHub Pages.

## 3. Что ещё не подключено

Сейчас на сайте нет платёжного провайдера, почты продавца, ИНН, Яндекс.Вебмастера и Яндекс.Метрики. Посетитель не видит служебных заготовок: кнопки оплаты ведут в Telegram, в оферте и политике указано, что реквизиты продавца будут указаны после регистрации.

### 3.1. Как снова добавить подтверждение Яндекс.Вебмастера

1. Добавьте сайт `https://alladinsharaf001-rgb.github.io/bayer-1688-site/` в Яндекс.Вебмастер.
2. Выберите подтверждение мета-тегом.
3. Вставьте в `<head>` каждой HTML-страницы строку вида:

```html
<meta name="yandex-verification" content="КОД_ИЗ_ВЕБМАСТЕРА">
```

4. Загрузите sitemap: `https://alladinsharaf001-rgb.github.io/bayer-1688-site/sitemap.xml`.

Для project site GitHub Pages файл `robots.txt` лежит по адресу `https://alladinsharaf001-rgb.github.io/bayer-1688-site/robots.txt`. Поисковики обычно читают `robots.txt` с корня хоста `https://alladinsharaf001-rgb.github.io/robots.txt`, который этому репозиторию не принадлежит. Поэтому sitemap лучше отправить вручную в Вебмастере и Search Console.

### 3.2. Как снова добавить Яндекс.Метрику

Сейчас в HTML оставлен только комментарий, что счётчик не подключён. Когда появится номер счётчика:

1. Создайте счётчик в Яндекс.Метрике.
2. Вставьте перед `</head>` на нужных страницах код Метрики и подставьте номер счётчика вместо `COUNTER_ID`:

```html
<script type="text/javascript">
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
ym(COUNTER_ID, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true });
</script>
```

3. Настройте цели:
   - клик по кнопке отправки формы заявки (`#lead-form submit`);
   - переход в бот заявок `@bayer_china_zayavki_bot`;
   - клик «Подписаться на канал» (`https://t.me/bayer_iz_kitaya_ru`);
   - клик по кнопке оформления чек-листа (`a[data-payment]`);
   - переходы на `/services.html` и `/warehouse.html`.

### 3.3. Оплата, реквизиты и почта

Когда появятся платёжная ссылка и реквизиты:

1. Замените ссылки «Оформить через Telegram» на платёжную ссылку ЮKassa / Prodamus / Робокассы в `checklist.html` и `proverka-postavshchika-1688/index.html`.
2. В `offer.html`, `privacy.html` и в тех же файлах внутри `proverka-postavshchika-1688/` укажите имя продавца, статус (самозанятый или ИП), ИНН и email.
3. Если нужна кнопка «Отправить на email» в форме заявки на главной, верните `mailto:` и атрибут с адресом почты.

### 3.4. Свой домен

Если позже подключите свой домен, замените базовый URL `https://alladinsharaf001-rgb.github.io/bayer-1688-site` во всех canonical, og:url, JSON-LD, `sitemap.xml`, `rss.xml` и `robots.txt`. Завершающий слэш у базового URL не нужен: пути уже начинаются с `/`.

## 4. Чек-лист после выкладки

1. Включите GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
2. Проверьте, что открывается `https://alladinsharaf001-rgb.github.io/bayer-1688-site/`.
3. Подтвердите сайт в Яндекс.Вебмастере и Google Search Console, отправьте sitemap.
4. Подключите Метрику по инструкции выше.
5. Заполните реквизиты и платёжную ссылку, когда они появятся.
