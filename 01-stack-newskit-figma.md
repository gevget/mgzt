# 01 — Архитектура Frontend, NewsKit и Figma

## 1.1. Стек
| Слой | Решение |
|---|---|
| Framework | Next.js + React + TypeScript strict |
| UI | `newskit` + `@emotion/react` + `@emotion/styled` |
| Темизация | NewsKit `createTheme`, `NewsKitProvider`, foundations/presets/component defaults |
| Разметка | HTML5; NewsKit Grid/GridLayout/Stack/Block; CSS Modules только для недостающих editorial layout и технических стилей |
| Шрифты | Golos Text и Literata, локальные WOFF2 из легального источника |
| Изображения | Next Image или NewsKit Image с адаптером responsive image; не дублировать рендер |
| Данные | TypeScript fixtures + repository interface; SSR/SSG для публичных данных |
| Тесты | Playwright, Vitest или эквивалент для чистых функций; axe при необходимости |
| Инструменты | ESLint, TypeScript, lockfile, Git; npm по умолчанию, не смешивать менеджеры |
| Будущий Backend | Payload CMS / PostgreSQL как предпочтительный кандидат, не устанавливать backend ради главной |

### Compatibility gate — обязательный первый шаг
NewsKit использует Emotion. Документация Next.js App Router на дату проверки относит Emotion к библиотекам, поддержка которых развивается. Не считать совместимость с React/Next последней версии доказанной. Предпочтительный консервативный вариант — Pages Router с корректным SSR Emotion, если существует поддерживаемая безопасная комбинация зависимостей. App Router допустим только после успешного spike с официально документируемой интеграцией и проверкой SSR/hydration. CMS можно разворачивать отдельно; не привязывать публичный фронт к её версии React.

В пустом проекте:
1. Посмотреть `npm view newskit version peerDependencies engines license`, совместимость React, Next, Emotion; выбрать поддерживаемый Node LTS и закрепить версии. Проверить security advisories. Не использовать устаревшие уязвимые версии ради совместимости.
2. Установить Next/React/TS и `npm install newskit @emotion/react @emotion/styled` в совместимых версиях. Проверить дополнительные зависимости по фактической документации.
3. Подключить NewsKitProvider (theme + обязательные настройки текущего API), NewsKit SSR и Emotion cache/critical CSS по документации выбранного роутера. Не копировать устаревшие snippets вслепую. Проверить правильный порядок CSS и style insertion.
4. Сделать spike: Header/Menu, Drawer, Headline, CardComposable/аналог, Button, Grid и фирменные шрифты. SSR HTML содержит заголовок и ссылки; нет FOUC, mismatch, ошибок console; production build и начальный рендер без JS показывают контент.
5. Записать `docs/implementation/stack-decision.md`: реальные версии, роутер, команды проверки, результаты и ограничения. При блокере — остановить зависимую часть и предложить вариант, не обходить проверку принудительной установкой. Не заменять NewsKit молча.

## 1.2. NewsKit: использовать, а не имитировать
Обязательно создать одну тему `medgazetaLight`, основанную на поддерживаемой светлой теме установленной версии. Foundations: цвета, размеры, шрифты, spacing, breakpoints. Presets: typography/style/space. Component defaults: ссылки, меню, кнопки, формы, карточки, разделители. В коде работать с семантическими токенами (02); названия кастомных токенов проверить на соответствие API NewsKit, при необходимости сопоставить с нативными именами. Не предполагать, что произвольный ключ уже существует в библиотеке.

Для всех компонентов сначала поиск в docs/Storybook → использование готового → theme override → композиция/тонкий адаптер → собственный компонент лишь при отсутствии подходящего решения.

| Потребность | Кандидат NewsKit (подтвердить API) |
|---|---|
| Layout | Grid, Cell, GridLayout, Block, Stack |
| Текст | Headline, TextBlock, Link |
| Preview | Card, CardComposable, CardContent, CardMedia, CardLink |
| Навигация | Menu, MenuItem, Drawer |
| Действия | Button, IconButton, TextInput/TextField |
| Разделители | Divider |
| Изображения | Image либо CardMedia с собственным responsive child |
| Иконки | Нативные NewsKit icons, единый набор |
| Состояния | Доступные компоненты loading/skeleton/feedback версии библиотеки |
| Слайдер | Проверить наличие подходящего паттерна в текущей версии; если нет — компактная доступная композиция из NewsKit primitives, без тяжёлого плагина по умолчанию |

Не строить отдельную дизайн-систему поверх NewsKit. Не применять глобальные CSS-селекторы к внутренним классам библиотеки. Не использовать две параллельные темы с разными цветовыми значениями. Токены из одного канонического файла преобразуются в тему; не дублировать hex/px в десятках мест.

## 1.3. Figma: подключение и связь с кодом
Официальная открытая библиотека: https://www.figma.com/community/file/1225806088244139801 (ссылка из NewsKit Design Overview; содержимое файла нужно открыть в Figma, оно не было доступно через веб-проверку). Не требуется отдельная покупка непроверенного кита.

1. Открыть Community Kit, создать копию в рабочем пространстве, сохранить upstream неизменённым.
2. Создать файл/библиотеку `MG / Design System` (или локальную копию без публикации, если план Figma не позволяет). Включить библиотеку в `MG / Website`. При использовании Figma MCP работать с фактическим file key и доступом пользователя, не придумывать node IDs.
3. Структура Figma: `00 Foundations`, `01 Components`, `02 Editorial Patterns`, `03 Homepage`, `04 Responsive & States`. Переменные/стили цветов, шрифтов, интервалов и размеров — по 02. Использовать Tokens Studio при наличии доступа; допустим ручной маппинг в JSON без заявления об автоматической синхронизации.
4. Использовать instances NewsKit, overrides, Auto Layout, variants. Не detach без причины. Кастомные композиции: Featured, ArticleRow, Issue, DocumentRow, Quote, AdSlot. Варианты desktop/tablet/mobile, empty/no-image/long-title.
5. Создать фреймы 1440, 1024, 768, 390 (и 320 как проверку), отобразить реальную плотность. Одинаковые ширины контейнера, интервалы и типографика в Figma и коде.
6. Файл `design/component-map.md`: Figma component/variant → реальный React export → wrapper → typography/style tokens → responsive variations → status. `design/tokens.json`: канонический набор токенов с версией; формат выбирается так, чтобы его можно было импортировать в тему. При наличии Tokens Studio описать соответствие форматов.
7. Если Figma доступ не предоставлен, не блокировать frontend: использовать опубликованную документацию и код, создать карту компонентов со статусом `figma-not-verified`, подготовить токены к импорту, запросить доступ в итоговом отчёте. Не утверждать, что Figma синхронизирована, пока не выполнено.

## 1.4. Предлагаемая структура репозитория
```text
AGENTS.md
README.md
docs/spec/                       # исходное ТЗ и этот комплект
docs/implementation/            # решения, матрица ТЗ, QA отчёт
design/tokens.json
design/component-map.md
public/assets/brand/
public/assets/editorial/
public/assets/issues/
public/assets/ads/
public/assets/fonts/
src/
  pages/                         # если Pages Router; иначе app/
  theme/                         # адаптация tokens.json к NewsKit
  providers/                     # NewsKit/Emotion
  components/
    ui/                          # тонкие адаптеры NewsKit
    layout/                      # header, footer, container
    editorial/                   # карточки и редакционные блоки
    shared/                      # ad, issue, document, quote
  features/home/
  features/search/
  data/                          # fixtures и repository
  lib/                           # routes, formatting, helpers
  types/
  styles/                        # reset, специфический layout
  tests/
```
Если выбран App Router, адаптировать структуру, не дублировать оба роутера. Не создавать сложную монорепу до появления backend. Не делать отдельный файл для каждого примитивного div.

## 1.5. Команды и сдача
`npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`. Обеспечить реальные scripts. `.env.example` без секретов; сборка mock-версии не требует ключей. Зафиксировать Node/lockfile и инструкции. Не устанавливать сторонние MCP/плагины без доступа и необходимости.

## 1.6. Источники
- https://www.newskit.co.uk/getting-started/code/engineering-quickstart/
- https://www.newskit.co.uk/getting-started/design/design-overview/
- https://www.newskit.co.uk/getting-started/design/design-quickstart/
- https://www.newskit.co.uk/theme/theming/creating-a-theme/
- https://www.newskit.co.uk/theme/presets/typography-presets/
- https://www.newskit.co.uk/theme/foundation/breakpoints/
- https://www.newskit.co.uk/components/overview/
- https://storybook.newskit.co.uk/
- https://github.com/newscorp-ghfb/NewsKit
- https://www.npmjs.com/package/newskit
- https://nextjs.org/docs/app/guides/css-in-js
- https://nextjs.org/docs/pages/guides/css-in-js
