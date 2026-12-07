# Технологический spike и решения

Проверка зафиксирована 7 декабря 2026 года; точные версии закреплены в `package.json` и lockfile.

| Уровень | Версия | Решение |
|---|---:|---|
| Next.js | 16.5.1 | Pages Router, статический HTML export для GitHub Pages; Emotion critical styles извлекаются при генерации `_document.tsx` |
| React / React DOM | 19.3.1 | Удовлетворяет заявленному диапазону NewsKit 10.0.0 `>=16.8 <=19` и требованиям Next.js |
| NewsKit | 10.0.0 | Библиотека установлена как runtime dependency; используются ее Provider, тема, Grid/Cell, CardComposable и интерфейсные компоненты |
| Emotion | 11.9.3 | Максимальная версия в peer-диапазоне NewsKit 10.0.0; `@emotion/server` 11.11.0 для SSR extraction |
| TypeScript | 5.9.3 | Строгий режим включён |
| Шрифты | Golos Text Variable 5.3.1; Literata Variable 5.3.1 | Локальные файлы Fontsource с лицензией OFL-1.1 |

## Результат совместимости

- Установка прошла штатно без `--force` и `--legacy-peer-deps`; npm audit сообщил 0 уязвимостей на момент установки.
- `npm run typecheck` проходит. Production build и браузерные проверки фиксируются отдельно в `qa-report.md` после запуска.
- npm показал peer-warning для транзитивной зависимости `react-virtual@2.10.4`, которая заявляет React 16/17. Неизменённая версия NewsKit включает эту зависимость; до браузерной проверки её ошибка не подтверждена. Компонент виртуализированного списка на главной не используется.
- В процессе установки npm сообщил о deprecated `eslint@9.39.1` и скрипте `core-js`; это сообщения зависимостей, не ошибки сборки.

## Стили NewsKit и публикация на Pages

`pages/_app.tsx` держит один Emotion cache в браузере и оборачивает страницы в `CacheProvider` и `NewsKitProvider`. Во время генерации `pages/_document.tsx` создаёт отдельный cache, собирает критические правила с `@emotion/server/create-instance` и добавляет их в `<head>`.

Первоначальный технический spike использовал `getServerSideProps`. Целевой хост GitHub Pages не запускает Node.js, поэтому для публикации маршрутная страница переведена на `getStaticProps`/`getStaticPaths`, а `output: "export"`. Все известные CMS-мок маршруты генерируются при сборке, неизвестный путь получает 404. Состояния, зависящие от query-параметров (поиск, теги и демонстрационные доступы), вычисляются в браузере. Новые slug-маршруты добавляются в следующую статическую сборку.

Workflow собирает сайт с `basePath: "/mgzt"`, отключает серверную оптимизацию `next/image` и публикует `out/` через GitHub Pages Actions. Обычная локальная сборка без `NEXT_PUBLIC_BASE_PATH` остаётся доступной из корня домена.

## Figma Kit

Официальная Community Kit указана в спецификации: [NewsKit Component Library and Theme v5.0](https://www.figma.com/community/file/1225806088244139801/newskit-component-library-and-theme-v5-0). Figma MCP возвращает подключённый профиль пользователя. При попытке открыть Community ID MCP вернул `Invalid fileKey argument`; у проекта нет предоставленного Figma-файла с документным `fileKey`, поэтому загрузить/подключить Community Kit и синхронизировать кодовые компоненты сейчас нельзя. Код опирается на установленный NewsKit npm-пакет, его API-типы и документацию; Figma-статус отмечен как `figma-not-verified`.
