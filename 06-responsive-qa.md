# 06 — Адаптивность, SEO, качество и приёмка

## 6.1. Матрица адаптивности
| Width | Container | Header | Slider | News | Articles | Docs / tech / quotes |
|---|---:|---|---|---|---|---|
| 320 | 288 | compact + drawer | image above | 1 col | 1 col | 1 / 1 / 1 |
| 390 | 358 | compact + drawer | image above | 1 col | 1 col | 1 / 1 / 1 |
| 480 | 440 | drawer | image above | 1 col | 1 (2 только ≥220 на карточку) | 1 / 1 / 1 |
| 768 | 720 | drawer | 6/6 или image above | center + asides below (2 col) | 2 col | 2 / 2 / 2 |
| 1024 | 960 | full nav если помещается | 7/5 | 8/4 + picks below | 4 либо 2 при узком контенте | 2 / 3 / 2–3 |
| 1280 | 1216 | full nav | 7/5 | 2/7/3 | 4 | 2 / 3 / 3 |
| 1440 | 1248 | full nav | 7/5 | 2/7/3 | 4 | 2 / 3 / 3 |
| 1920 | 1248 | full nav | 7/5 | 2/7/3 + ear if active | 4 | 2 / 3 / 3 |

Проверить также 375, 640, 1023, 1279, 1599, 1600, landscape mobile; 200% zoom и reflow при ширине 320 CSS px. Условия переходов совпадают с theme breakpoints. Не уменьшать шрифты до 10 px ради навигации. Страница без горизонтального overflow, рекламные уши не влияют на контейнер. При длинных заголовках и росте системного шрифта допустим рост высоты блоков. Проверить реальные computed CSS sizes. На 1440×900 первый экран показывает masthead, полноценный слайдер и начало главного news grid, а не только один огромный hero. На 390×844 видны header, слайдер и начало следующего новостного блока при обычной длине контента; это визуальный ориентир, не требование обрезать текст.

## 6.2. Доступность
Ориентир WCAG 2.2 AA (дополнительная проектная конкретизация требований §8). Проверить contrast 4.5:1 для обычного текста, 3:1 для крупного и релевантных non-text controls; ссылки различимы не только цветом. Focus 2 px видим. Touch targets 44×44 предпочтительно, не ниже применимого AA minimum с исключениями. `lang=ru`, `header/nav/main/aside/footer`, один осмысленный H1 на главной (например visually-hidden «Медицинская газета — новости и публикации»), H2 названия секций, H3 карточки если уместно, не назначать все headline H1. Skip link к main. Кнопки с type/aria-label, формы с labels и errors. Изображения с правильным alt. Проверить keyboard-only, focus order и screen reader labels, drawer trap/restore, слайдер, отсутствие focus в скрытых элементах. Не отключать zoom, не удалять outline. Reduced motion. Не заявлять полное WCAG соответствие только по axe.

## 6.3. SEO
- SSR/SSG: основное содержание, nav, ссылки и метаданные есть в исходном HTML, не только после загрузки JS. `title`, description, canonical (из environment config только для проверенного production domain), Open Graph image с правами. Для mock/staging `noindex, nofollow`; запрет индексации demo news и dev components. Не рассчитывать только на robots.txt для защиты staging.
- Semantic headings, anchor href, Russian language. Структурированные данные Organization/WebSite только с проверенными реквизитами; NewsArticle/Article на реальных внутренних страницах, не выдавать demo за реальное издание. Не добавлять fake logo URL, fake dates, rating. Breadcrumbs на внутренних страницах, не обязательны на главной.
- sitemap.xml и robots.txt конфигурируются по окружению; в production включаются реальные индексируемые страницы, а не заглушки. 404/500 status. Legacy URL migration/redirect map — отдельная задача, предложенные routes не утверждены.

## 6.4. Производительность и безопасность
Исходное ТЗ: загрузка главной ≤3 секунд при стандартном соединении; методика не определена. Ввести воспроизводимый ориентир: production build, Lighthouse mobile preset/задокументированный профиль, 3 запуска, медиана; отдельно desktop. Цели Core Web Vitals LCP ≤2.5s, CLS ≤0.1, INP ≤200ms — INP в production требует полевых данных; в лаборатории проверять responsiveness/TBT как proxy, не объявлять INP измеренным. Сохранить отчёт с конфигурацией. Lighthouse ≥90 performance/accessibility/SEO как желательная цель, не выдавать за обязательное требование заказчика. Проверить SSR no-JS, LCP hero, отсутствие FOUC, responsive images, lazy below fold. Проверить размер начального JS, не подключать 2 дизайн-системы/икон-пака/slider library без нужды. Целевой budget первого экрана ~1 MB transferred как ориентир, фиксировать измерение, не жертвовать читаемостью ради числа. CDN/cache архитектурно предусмотрены, production провайдер отдельно.

Не передавать секреты/PII, не отправлять mock login data, sanitize будущий rich text, allowlist внешних URL/asset domains, не вставлять произвольный HTML в DOM. Проверить зависимости и advisories; security headers и HTTPS на production deployment (не считать localhost проверкой). Платные документы и реальные права только server-side, не хранить private PDF в public. Не реализовывать полную compliance-проверку 152-ФЗ на mock этапе; реальная локализация данных, согласия и безопасность — отдельные требования backend/deploy. Отсутствие интеграции явно указать.

## 6.5. Тестовые сценарии
| ID | Проверка | Ожидаемый результат |
|---|---|---|
| A01 | Install + build + typecheck + lint | Чистая установка из lockfile, реальные scripts, без ошибок |
| A02 | NewsKit usage | Установлен, тема applied, список импортов и адаптеров, не только CSS имитация |
| A03 | SSR | В исходном HTML основной контент и ссылки, no FOUC/hydration errors |
| A04 | Все 11 блоков | Согласованный порядок, mandatory content и сквозные зоны |
| A05 | Typography | Главная ≤32px headline, 16–24 основной диапазон; Golos/Literata кириллица; no unexpected display presets |
| A06 | Grid | 1248 max, desktop 2/7/3, responsive no overlap; computed gutters |
| A07 | Header nav | Все 8 ссылок, logo, search, login, подписка, mobile drawer |
| A08 | Carousel | 4 distinct slides, next/prev/dots, keyboard, 0/1/long title, no autoplay |
| A09 | News rows | 1 + 2–3 + 5–7, 2–3 picks, 3–5 trends; разные публикации в основной зоне |
| A10 | Images | Distinct real/approved demo assets or explicitly identified fallback, intrinsic sizes, source manifest, crop checks |
| A11 | Search | Query encoding, Enter, clear, results grouped, empty, URL back/forward |
| A12 | Link crawl | Все видимые internal links имеют валидный route, no `#` placeholders (кроме настоящих anchors), unknown slug → 404 |
| A13 | Issue access | 5 viewer states из 05, правильные CTA, нет открытого платного PDF |
| A14 | Ads | Active/empty, desktop ear only when space, mobile fallback, no overflow, no fake real campaign |
| A15 | Optional content | Empty section, failed image/weather, long title, 300-char quote, missing author/number |
| A16 | Mobile | 320/390/768 no overflow, drawer, search, touch areas, priority order |
| A17 | Accessibility | axe автоматические проверки + keyboard manual + focus/reduced-motion |
| A18 | SEO | metadata, staging noindex, no fabricated structured data, proper status |
| A19 | Browser | Chromium/Firefox/WebKit Playwright; реальный Safari/Edge/Yandex manual при доступности, иначе указать не проверено |
| A20 | Perf | Lighthouse reports + screenshot baseline + documented measurements |

## 6.6. Артефакты сдачи Codex
- `docs/implementation/requirements-matrix.md`: исходное ТЗ → компонент/путь → статус (done/mock/deferred/blocked) → тест. Не отмечать весь §4 как done из-за mock UI.
- `docs/implementation/stack-decision.md`, `design/tokens.json`, `design/component-map.md`, `assets-manifest.json`.
- `docs/implementation/qa-report.md`: команды, реальный результат, браузеры, размеры, измерения, открытые issues и рекомендации. Список всех отличий от спецификации и причин, отсутствующих исходных материалов, неработающих интеграций.
- Скриншоты production build при 100%: 1440×900, 1920×1080, 1280×800, 1024×768, 768×1024, 390×844, 320×568; full-page + first viewport для 1440 и 390. Отдельно mobile drawer, search, slider state, ad active и issue states. Не использовать zoom для улучшения screenshot. Если browser tools недоступны, честно указать.
- `README.md`: запуск, версии, структура, где редактировать fixtures/тему, как подключить CMS, ограничения, источники/лицензии.

### Итоговая проверка визуала
Главная выглядит как профессиональная газета: спокойный header, 12–24 px типографика, умеренный hero, разные редакционные композиции, фотографии не повторяются, зелёный акцент дозирован, компактность сохраняется на больших экранах, mobile не выглядит уменьшенной desktop-копией. Ни один обязательный блок не удалён ради эстетики. Все функции в scope работают, всё за scope честно обозначено. Если есть отклонение — не скрывать, предложить следующее действие.

Ссылки на стандарты: https://www.w3.org/TR/WCAG22/ ; https://web.dev/articles/vitals ; https://www.newskit.co.uk/theme/foundation/breakpoints/ .

## Дополнение v2 — visual review
Выполнить 7.9 из 07-visual-references.md: сопоставить все пять референсов с конкретными компонентами, full-page desktop/mobile, крупные фото без роста headline, белые подложки и линии. Проверить центрированный masthead и fallback, crop hero 2:1, появление начала новостей в 1440×900, отсутствие лишних карточных рамок. Документировать отклонения и блокеры.
