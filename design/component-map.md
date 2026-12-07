# Компоненты и NewsKit

Тема `src/theme/index.ts` расширяет `newskitLightTheme` через `createTheme`; `NewsKitProvider` подключён в `pages/_app.tsx`. Редакционная сетка использует официальные NewsKit Grid и Cell, а карточки — CardComposable.

## Реально используемые компоненты

| NewsKit | Применение |
|---|---|
| `NewsKitProvider` | Единая тема приложения |
| `Grid`, `Cell` | Сетки статей, Правотеки, технологий, цитат |
| `Headline` | Семантические заголовки; `headingAs` задаёт h1–h3 |
| `TextBlock` | Лиды, описание, длинный текст |
| `Button`, `IconButton` | CTA, управление слайдером/меню |
| `CardComposable` | Редакционные карточки публикаций |
| `Divider` | Тонкие структурные разделители |
| `Drawer` | Клавиатурно-доступная мобильная навигация |
| `TextField` | Поле поиска |
| `createTheme`, `newskitLightTheme` | Единая NewsKit-тема, цвет бренда и именованные типографические пресеты |

## Редакционные компоненты проекта

- `SiteHeader`, `SiteFooter`, `SiteLayout` — оболочка, логотип, навигация, демонстрационное состояние.
- `LeadCarousel` — ручная карусель на 4 материала; без автопрокрутки.
- `EditorialCard`, `PublicationList`, `SectionHeading` — типовые форматы материала.
- `NewsColumns`, `ArticlesSection`, `AboutSection`, `LegalSection`, `TechnologySection`, `IssueSection`, `QuotesSection` — композиции главной.
- `RoutePage` — server-resolved mock-страницы разделов, материалов, поиска и доступа.
- `DemoAdvertisementSlots` — отключённые в mock-данных размещения с явным preview-режимом и адаптивными форматами.
- `InformationView` — шаблон наполненных информационных страниц с типизированными секциями.
- `LongReadPage` — расширенная редакционная статья из NewsKit-элементов и семантических композиционных блоков.
- Галерея, видео-заглушка и мобильная таблица — проектные композиции: NewsKit не предоставляет готовый компонент, соответствующий конкретному редакционному сценарию; кнопки меню и поиска остаются NewsKit `IconButton`.

Токены палитры и контрольных ширин находятся в `design/tokens.json`; глобальные стили задают только layout/редакционные композиции и адаптивность.

## Статус Figma

Официальный NewsKit Community Kit указан в `docs/implementation/stack-decision.md`. Figma MCP профиль подключён, но Community ID не принимается как file key, а рабочий Figma-файл проекта не предоставлен. Поэтому соответствие React-компонентов узлам Figma не подтверждено (`figma-not-verified`).
