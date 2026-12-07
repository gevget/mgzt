# 04 — Компоненты, модели данных, контент и изображения

## 4.1. Каталог переиспользуемых компонентов
Названия — внутренние проектные компоненты; не утверждение о наличии одноимённых экспортов NewsKit. Реализовать через готовые компоненты библиотеки, где доступны. Варианты оформлять props/variants, не копированием markup.

| Компонент | Назначение | Варианты / особенности |
|---|---|---|
| `SiteHeader`, `Masthead`, `PrimaryNav` | Сквозная шапка | desktop/mobile, anonymous/authenticated, weather available/unavailable |
| `SearchForm`, `MobileNavDrawer` | Поиск и меню | closed/open, query/clear/error; keyboard, focus restore |
| `EditorialContainer`, `SectionHeader` | Сетка и секции | heading level independent, link optional, rule optional |
| `FeaturedCarousel` | Слайдер | 0/1/3/4, no-image, long title, first slide SSR |
| `EditorialCard` | Универсальный preview | `featured`, `standard`, `horizontal`, `compact`, `textOnly`; image aspect preset; showLead/showMeta |
| `ArticleMedia` | Фото | responsive, missing/error, focal point, credit |
| `ArticleMeta`, `Kicker` | Автор/дата/рубрика | дата без автора, несколько авторов, category link |
| `NewsList`, `EditorialCollection` | Последние / выбор / тренды | rows, optional thumbnail, configurable items |
| `DocumentRow` | Правотека | pdf/doc/missing, number/date/source/description |
| `IssueFeature`, `IssueCover` | Последний номер | anonymous/no access/subscribed/owned/no issue |
| `QuoteCard` | Цитаты | portrait/no portrait, author link optional |
| `AdvertisementSlot` | Рекламный слот | banner/ear/inline-ready; active/empty/preview/failed |
| `AboutNewspaper`, `SiteFooter` | Институциональные блоки | empty optional links, verified contacts |
| `EmptyState`, `ErrorState`, `Skeleton` | Состояния | локальные, без полноэкранного spinner для главной |
| `DemoNotice` | Маркер прототипа | dev/staging only, не продакшен-контент |

Компоненты документировать в dev-only showcase `/dev/components` или Storybook (не включать в индекс/production routes). На одной странице показать все размеры, no-image, длинные русские слова/заголовки, пустые поля, keyboard focus, disabled/active. Не добавлять Storybook как отдельную тяжёлую задачу, если простой каталог быстрее. Не привязывать UI к полям конкретной CMS напрямую.

## 4.2. Типы данных (контракт, не готовый API)
```ts
export type ContentKind = 'news' | 'article' | 'technology';
export type Asset = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: { x: number; y: number }; // 0..1
  credit?: string;
  sourceUrl?: string;
  license?: string;
  decorative?: boolean;
};
export type AuthorRef = { id: string; slug?: string; name: string; role?: string; photo?: Asset };
export type CategoryRef = { slug: string; name: string };
export type Publication = {
  id: string; slug: string; kind: ContentKind;
  title: string; lead?: string; publishedAt: string; // ISO 8601 with offset
  category?: CategoryRef; authors: AuthorRef[];
  image?: Asset; photoCredit?: string; tags: string[];
  isDemo?: boolean;
};
export type LibraryDocument = {
  id: string; slug: string; title: string; documentNumber?: string;
  adoptedAt?: string; publishedAt?: string; source?: string;
  description?: string; fileFormat?: 'PDF' | 'DOC' | 'DOCX';
  fileUrl?: string; isDemo?: boolean;
};
export type Issue = {
  id: string; slug: string; numberLabel: string; publishedAt?: string;
  cover?: Asset; description?: string; purchasable: boolean;
  isDemo?: boolean; // do not include private PDF URL in home payload
};
export type Quote = { id: string; text: string; speaker: AuthorRef; sourceUrl?: string; isDemo?: boolean };
export type AdPlacement = 'home-banner-01' | 'home-banner-02' | 'desktop-right-ear';
export type Ad = {
  id: string; placement: AdPlacement; desktop: Asset; mobile?: Asset;
  destination?: string; startsAt?: string; endsAt?: string;
  priority: number; enabled: boolean; impressionLimit?: number;
  advertiser?: string; erid?: string; isDemo?: boolean;
};
export type Viewer = { state: 'anonymous' | 'signed-in'; issueAccess: 'unknown' | 'none' | 'subscription' | 'owned' };
export type HomeData = {
  slides: Publication[]; mainNews?: Publication; secondaryNews: Publication[];
  latestNews: Publication[]; editorPicks: Publication[]; trends: Publication[];
  articles: Publication[]; about: { text: string[]; image?: Asset };
  legalDocs: LibraryDocument[]; technologies: Publication[];
  latestIssue?: Issue; quotes: Quote[]; ads: Ad[];
};
```
SiteConfig отдельно: nav, routes, footer groups, проверенные реквизиты/соцсети, locale, timezone, weatherCity, brand assets. Контракты `getHomeData()`, `getPublicationBySlug()`, `search(query)`, `getIssue()`, `getViewer()`; fixture repository сейчас, CMS adapter потом. Для SSG/SSR использовать подходящие server-side data hooks, не собирать главную через 15 client fetch. Viewer-specific access не кешировать публично; для прототипа переключатель состояний локален и dev-only. В настоящем backend права проверяются сервером при каждом защищённом запросе. Обрабатываем null/undefined и пустые массивы; при недоступности одного блока не ломаем страницу.

Редакторские правила: порядок slides/editorPicks/trends/articles/legalDocs/technologies/quotes сохранять из CMS; сроки публикаций и рекламы проверяются в production на сервере. LatestNews сортируются по timestamp descending. В fixtures не повторять id из slider/main/secondary/latest между ними; остальные ручные коллекции могут пересекаться в production, не дедуплицировать ценой изменения редакционного выбора без правила. Slug стабильный, не строить из меняющегося заголовка в render. Rich text не вводить через опасный HTML; будущий CMS renderer должен sanitise контент. Дата — русская локаль, формат по 02. Quote max 300 символов с пробелами (Unicode-aware). Проверять лимиты блоков из 03.

## 4.3. Демонстрационное наполнение (не публиковать как реальные новости)
Создать полноценные fixtures: все карточки имеют естественные, разные заголовки (ориентир 45–100 символов), лиды 80–150 символов, категории, относительные даты из одной фиксированной базовой даты для воспроизводимых скриншотов. Имена авторов в mock — «Редакция»/«Автор (демо)», не имитация реального врача. В staging заметное, но ненавязчивое сообщение «Демонстрационные материалы». Ниже примеры тематик и slug; не придумывать медицинские выводы, статистику или фактические события.

| Место | Заголовок / тема | Slug / визуал |
|---|---|---|
| Slide 1 | Как меняется работа врача в цифровой клинике | `digital-clinic-workflow` / врач у рабочей станции |
| Slide 2 | Научная публикация: от исследования до профессиональной дискуссии | `research-to-publication` / лаборатория |
| Slide 3 | Медицинское образование и непрерывное развитие специалистов | `medical-education` / учебный семинар |
| Slide 4 | Как организовать профессиональный обмен опытом в клинике | `clinical-experience` / обсуждение команды |
| Main news | Современная диагностика: какие вопросы обсуждает медицинское сообщество | `diagnostics-discussion` / диагностическое оборудование |
| Secondary 1 | Организация работы амбулаторного звена | `outpatient-workflow` / кабинет врача |
| Secondary 2 | Работа с медицинскими данными: вопросы для практики | `medical-data` / монитор без персональных данных |
| Secondary 3 | Профессиональная коммуникация в медицинской команде | `team-communication` / обсуждение |
| Latest 1–6 | Медицинская документация; подготовка к научной конференции; образовательные материалы; культура безопасности; организация приёма; обзор редакционных рубрик | 6 отдельных slugs; текстовые строки |
| Editor picks 1–3 | История медицинской журналистики; роль рецензирования; профессиональный диалог | 3 slugs; архив/печатное издание, остальное текст |
| Trends 1–4 | Информационные системы; исследовательские методики; медицинское оборудование; образовательные технологии | 4 slugs; 4 разные фотографии |
| Articles 1–4 | Как читать научные статьи; редакционная работа с источниками; профессиональный язык в медицине; организация медицинской библиотеки | 4 slugs; 4 разные фото |
| Technologies 1–3 | Цифровые инструменты врача; медицинская визуализация; автоматизация лабораторных процессов | 3 slugs; 3 разные фото |
| About | «Медицинская газета — профессиональная площадка для знакомства с новостями, публикациями и документами медицинской отрасли. На страницах издания объединяются научная информация и профессиональная дискуссия.» | редакционная фотография или книги/газеты |
| Legal docs 1–4 | «Демонстрационный нормативный документ: организация работы» и аналогичные явно маркированные примеры | номер «ДЕМО», без вымышленных реквизитов и настоящих скачиваний |
| Latest issue | «Макет номера» / «Демонстрационный выпуск» | mock cover с соответствующей надписью |
| Quotes 1–3 | нейтральные короткие демонстрационные фразы о чтении, обмене знаниями, работе редакции | «Спикер 1 (демо)» и т. п.; лицензированные нейтральные портреты/аватары, не выдавать модель за реального врача |

В detail mock-странице показать заголовок, лид и краткий нейтральный demo текст. Не генерировать клинические рекомендации или фактические новости. Не использовать lorem ipsum, одинаковые заголовки и один stock asset для всех блоков.

## 4.4. Изображения: полный asset brief
Нужны реальные визуальные материалы для качественного прототипа. Не строить страницу из серых skeleton вместо фото. Источники: предоставленные заказчиком фотографии; затем лицензированные Pexels/Unsplash/Wikimedia Commons или собственные изображения с документированными правами. Не забирать фото с сайта конкурента/новостного издания без разрешения. Если нет network или инструмента загрузки, подготовить manifest и явные аккуратные placeholder assets локально; зафиксировать недостающие фото и не выдавать их за финальный результат. Не оставлять URL к чужим image CDN в production runtime. Не использовать random source endpoints.

| Asset family | Кол-во в baseline | Исходник | Desktop render на 1440 | Mobile render на 390 |
|---|---:|---|---|---|
| `slide-01..04` | 4 | 1600×900+ или 1600×1067 | 718×359 (2:1) | 358×201 (16:9) |
| `news-main` | 1 | 1200×800+ | ~418×279 (3:2) | 358×239 |
| `news-secondary-01..03` | 2–3 | 480×360+ | 88–112×66–84 | 96×72 |
| `editor-01..03` | 1–3 | 720×480+ | 188×125 / 64×48 | до 96×72 в rows |
| `trend-01..04` | 4 | 480×360+ | 80×60 | 88×66 |
| `article-01..04` | 4 | 1200×800+ | 294×196 | 358×239 |
| `about-editorial` | 1 | 1200×675+ | 506×285 | 358×201 |
| `technology-01..03` | 3 | 1200×675+ | 400×225 | 358×201 |
| `issue-cover` | 1 | 700×980+ | 160–190×220–268 | 100–120×140–170 |
| `quote-01..03` | 3 | 400×400+ | 56×56 | 56×56 |
| `ad-banner`, `ad-mobile`, `ad-ear` | до 3 | креативы отдельно | 1248×156 или 970×90; 120×300–600 | 358×119 |
| `brand-logo` | 1 | SVG предпочтительно; приложен растровый концепт | 250–300 ширина | 150–190 |

Примерный объём baseline: 24–27 редакционных изображений с портретами и обложкой, плюс рекламные демо-ассеты и логотип. Использовать фотографии с естественной редакционной эстетикой: реальные клиники/лаборатории, нейтральные холодные/тёплые оттенки, без медицинских персональных данных, без читаемых чужих логотипов, без крови и медицинской сенсационности. Избегать стереотипных стоковых фото рукопожатий, сияющих врачей и чрезмерной постановочности. Лица и главный объект в safe area для разных crops; проверять каждый crop на 390 и 1440.

## 4.5. Технические требования к медиа
- `public/assets/editorial/`, `issues/`, `ads/`, `brand/`; понятные filenames, локальные файлы. Форматы WebP/AVIF для фото, SVG для корректных векторных ассетов, PNG для необходимости transparency.
- `assets-manifest.json`: id, filename, original URL/источник, license/rights, photographer/credit, dimensions, focal point, alt, isDemo. Для сгенерированных макетов — указать generated/demo. Не копировать из интернета фото без источника.
- Responsive `srcset`/`sizes` и intrinsic dimensions. Использовать `next/image` в composable media либо NewsKit Image с соответствующей оптимизацией, не загружать оба. Ориентировочные responsive widths: 160, 320, 480, 640, 960, 1280, 1600. Не растягивать маленькие thumbnails в hero. `object-fit: cover` для фото; `contain` для обложек и логотипа.
- Первое LCP-изображение — приоритетная загрузка; остальные ниже fold lazy. Не preload все слайды и все шрифты. Ориентиры веса: hero 120–250 KB в типичном desktop rendition, cards 40–100 KB, thumbs 10–30 KB; оценивать качество, не считать это универсальной границей. Зарезервировать размеры до загрузки. Если asset падает — тематически нейтральный fallback, не битый img.
- Alt описывает содержание, а не дублирует соседний headline; декоративные фото/аватары, если контекст уже передаёт всё, могут иметь `alt=""`. Если изображение отдельная ссылка — доступное имя обязательно. У фотографий сохранить attribution в данных и отображать по требованиям лицензии.
- Демо-обложка и реклама: простой аккуратный локальный artwork, явно маркированный «Макет номера» и «Рекламное место», не имитация реального выпуска/партнёра.

Документация компонентов: https://www.newskit.co.uk/components/card-composable/ ; https://www.newskit.co.uk/components/headline/ ; https://www.newskit.co.uk/components/image/ .

## Дополнение v2 — медиа и варианты
Референсы из assets/references — только для анализа. Использовать самостоятельные разрешённые изображения, не кропать чужие макеты для сайта. Слайдер baseline 2:1, допустимо 16:9 desktop (см. 03); центральная карточка 3:2, малые 4:3. Для размеров и высоты слайдера приоритет у обновлённого 03. Варианты `panel-overlap` и `featured-overlay` — необязательные демонстрации dev-каталога, не публичные дополнительные секции.
