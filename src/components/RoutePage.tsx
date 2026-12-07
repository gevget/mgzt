import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useSyncExternalStore } from "react";
import { Button, CardComposable, Headline, TextBlock } from "newskit";
import type { EditorialTag, EditorialTopic, InformationPage, Issue, LibraryDocument, LongReadPage, Publication, SearchGroup } from "@/types/content";
import { FOOTER_LINK_GROUPS, findSearchGroups, getAllPublications, getDocuments, getEditorialTags, getEditorialTopics, getNewsCollection, getPublicationsByTag, SITE_NAVIGATION } from "@/data/mockRepository";
import Image from "next/image";
import { PublicationList, SectionHeading } from "@/components/Editorial";
import { EditorialModuleView } from "@/components/EditorialModules";
import { SiteLayout } from "@/components/SiteChrome";
import { withBasePath } from "@/lib/sitePath";

export type RouteView = {
  type: "search" | "listing" | "topics" | "issueArchive" | "publication" | "document" | "information" | "text" | "issue" | "reader" | "account" | "contact" | "sitemap" | "authors" | "notFound";
  title: string;
  description?: string;
  items?: Publication[];
  topics?: EditorialTopic[];
  tags?: EditorialTag[];
  activeTopic?: string;
  activeTag?: string;
  listingScope?: "news" | "topic" | "tag";
  issues?: Issue[];
  issue?: Issue;
  documents?: LibraryDocument[];
  publication?: Publication;
  longRead?: LongReadPage;
  informationPage?: InformationPage;
  document?: LibraryDocument;
  groups?: SearchGroup[];
  query?: string;
  state?: string;
  href?: string;
};

function DemoLabel() { return <p className="route-demo-label">Демонстрационный материал. Содержание и реквизиты требуют проверки редакцией.</p>; }

function Breadcrumbs({ title }: { title: string }) {
  return <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>;
}

type QueryValues = Record<string, string | string[] | undefined>;

function queryString(query: QueryValues, name: string): string | undefined {
  return typeof query[name] === "string" ? query[name] as string : undefined;
}

function viewWithQuery(view: RouteView, query: QueryValues): RouteView {
  if (view.type === "search") {
    const searchQuery = queryString(query, "q") ?? "";
    return { ...view, query: searchQuery, groups: findSearchGroups(searchQuery) };
  }
  if (view.type === "topics") {
    const tag = queryString(query, "tag");
    if (tag) return { type: "listing", title: `Материалы по метке «${tag}»`, description: "Материалы всех форматов с выбранной редакционной меткой.", items: getPublicationsByTag(tag), topics: getEditorialTopics(), tags: getEditorialTags(), activeTag: tag, listingScope: "tag" };
  }
  if (view.type === "listing" && view.listingScope === "news") {
    const category = queryString(query, "category");
    const tag = queryString(query, "tag");
    const collection = queryString(query, "collection");
    const topics = getEditorialTopics();
    const activeTopic = topics.find((topic) => topic.slug === category);
    return {
      ...view,
      title: activeTopic ? `Новости: ${activeTopic.name}` : tag ? `Новости по метке «${tag}»` : "Все новости",
      items: getNewsCollection(collection, category, tag),
      topics,
      ...(activeTopic ? { activeTopic: activeTopic.slug } : { activeTopic: undefined }),
      ...(tag ? { activeTag: tag } : { activeTag: undefined }),
    };
  }
  if (view.type === "account") return { ...view, state: queryString(query, "state") };
  if (view.type === "issue" && !view.issue) return { ...view, state: queryString(query, "intent") };
  if (view.type === "reader") return { ...view, state: queryString(query, "viewer") };
  return view;
}

function SearchView({ view }: { view: RouteView }) {
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const groups = view.groups ?? [];
  const allResults = groups.flatMap((group) => group.results);
  const authors = [...new Set(allResults.map((result) => result.author).filter((author): author is string => Boolean(author)))];
  const filteredGroups = groups
    .filter((group) => !selectedGroup || group.name === selectedGroup)
    .map((group) => ({
      ...group,
      results: group.results.filter((result) => {
        if (selectedAuthor && result.author !== selectedAuthor) return false;
        if (dateFrom && (!result.publishedAt || result.publishedAt.slice(0, 10) < dateFrom)) return false;
        if (dateTo && (!result.publishedAt || result.publishedAt.slice(0, 10) > dateTo)) return false;
        return true;
      }),
    }));
  const matches = filteredGroups.flatMap((group) => group.results);

  function highlight(text: string) {
    const query = view.query?.trim();
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = text.split(new RegExp(`(${escaped})`, "ig"));
    return parts.map((part, index) => part.toLocaleLowerCase("ru-RU") === query.toLocaleLowerCase("ru-RU")
      ? <mark key={`${part}-${index}`}>{part}</mark>
      : part);
  }

  return <>
    <p className="eyebrow">Поиск по демонстрационным материалам</p><Headline headingAs="h1" className="route-title">Результаты поиска</Headline>
    <p className="route-lead">{view.query ? <>Запрос: <strong>«{view.query}»</strong></> : "Введите слово или тему в поиске."}</p>
    <DemoLabel />
    {allResults.length > 0 && <form className="search-filters" onSubmit={(event) => event.preventDefault()} aria-label="Фильтры результатов поиска">
      <label>Раздел<select value={selectedGroup} onChange={(event) => setSelectedGroup(event.target.value)}><option value="">Все разделы</option>{groups.filter((group) => group.results.length > 0).map((group) => <option key={group.name} value={group.name}>{group.name}</option>)}</select></label>
      <label>Автор<select value={selectedAuthor} onChange={(event) => setSelectedAuthor(event.target.value)}><option value="">Все авторы</option>{authors.map((author) => <option key={author} value={author}>{author} · демо</option>)}</select></label>
      <label>С даты<input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} /></label>
      <label>По дату<input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} /></label>
      <button type="button" className="text-button" onClick={() => { setSelectedGroup(""); setSelectedAuthor(""); setDateFrom(""); setDateTo(""); }}>Сбросить фильтры</button>
    </form>}
    {view.query && matches.length === 0 && <p className="empty-state">По этому запросу и выбранным фильтрам в демонстрационной коллекции ничего не найдено.</p>}
    {filteredGroups.filter((group) => group.results.length).map((group) => <section key={group.name} className="route-section"><SectionHeading title={group.name} />{group.results.map((result) => <article key={result.id} className="search-result"><Link href={result.href}>{highlight(result.title)}</Link><p>{highlight(result.description)}</p><small>{result.publishedAt ? new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "Europe/Moscow" }).format(new Date(result.publishedAt)) : "Дата не указана"}{result.author ? ` · ${result.author} (демо)` : ""}</small></article>)}</section>)}
  </>;
}

function TopicIndexView({ view }: { view: RouteView }) {
  return <>
    <p className="eyebrow">Материалы по направлениям</p>
    <Headline headingAs="h1" className="route-title">Направления</Headline>
    <p className="route-lead">Выберите тему или откройте общую ленту. Рубрики объединяют новости, статьи и материалы о технологиях.</p>
    <DemoLabel />
    <div className="topic-index-actions"><Button href={withBasePath("/news")}>Все новости</Button><Button href={withBasePath("/articles")}>Все статьи</Button></div>
    <section className="topic-index-grid" aria-label="Редакционные направления">
      {(view.topics ?? []).map((topic) => <CardComposable as="article" className="topic-card" key={topic.slug}>
        <Link className="topic-card-link" href={`/topics/${encodeURIComponent(topic.slug)}`}>
          <span className="topic-card-count">{topic.count} {topic.count === 1 ? "материал" : topic.count < 5 ? "материала" : "материалов"}</span>
          <h2>{topic.name}</h2><p>{topic.description}</p><span className="topic-card-more">Перейти к материалам <span aria-hidden="true">→</span></span>
        </Link>
      </CardComposable>)}
    </section>
    <section className="tag-index" aria-labelledby="tag-index-title">
      <div className="section-heading"><Headline headingAs="h2" id="tag-index-title">Популярные метки</Headline><Link href="/news">Вся лента →</Link></div>
      <div className="tag-cloud">{(view.tags ?? []).map((tag) => <Link key={tag.name} href={`/topics?tag=${encodeURIComponent(tag.name)}`}>{tag.name}<span>{tag.count}</span></Link>)}</div>
    </section>
  </>;
}

function TopicFilters({ view }: { view: RouteView }) {
  if (!view.topics?.length) return null;
  if (view.listingScope === "tag") return <p className="active-filter">Метка: <strong>{view.activeTag}</strong> <Link href="/topics">Сбросить и открыть направления</Link></p>;
  const topicScope = view.listingScope === "topic";
  const baseHref = topicScope ? "/topics" : "/news";
  return <div className="listing-filters">
    <nav className="topic-filter" aria-label="Фильтр новостей по направлению">
      <Link href={baseHref} aria-current={!view.activeTopic && !view.activeTag ? "page" : undefined}>{topicScope ? "Все направления" : "Все новости"}</Link>
      {view.topics.map((topic) => <Link key={topic.slug} href={topicScope ? `/topics/${encodeURIComponent(topic.slug)}` : `/news?category=${encodeURIComponent(topic.slug)}`} aria-current={view.activeTopic === topic.slug ? "page" : undefined}>{topic.name}</Link>)}
    </nav>
    {view.activeTag && <p className="active-filter">Метка: <strong>{view.activeTag}</strong> <Link href="/news">Сбросить</Link></p>}
  </div>;
}

function IssueArchiveView({ issues }: { issues: Issue[] }) {
  const years = [...new Set(issues.map((issue) => issue.publishedAt.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  const [year, setYear] = useState("all");
  const visible = year === "all" ? issues : issues.filter((issue) => issue.publishedAt.startsWith(year));
  return <>
    <p className="eyebrow">Печатная газета · цифровой архив</p>
    <Headline headingAs="h1" className="route-title">Архив номеров</Headline>
    <p className="route-lead">Номера, которые удалось подтвердить по открытым материалам mgzt.ru. Карточки ведут к источнику издателя; новые выпуски появятся после переноса архива.</p>
    <DemoLabel />
    <section className="archive-note" aria-label="О доступе к архиву">
      <div><h2>Читайте газету целиком</h2><p>На странице подписки mgzt.ru указаны PDF-выпуски и архив номеров с 2006 года после авторизации. Условия и права доступа нужно подтвердить при переносе.</p></div>
      <Button href={withBasePath("/subscription")}>О подписке</Button>
    </section>
    <div className="archive-toolbar"><label htmlFor="archive-year">Год выпуска</label><select id="archive-year" value={year} onChange={(event) => setYear(event.target.value)}><option value="all">Все годы</option>{years.map((item) => <option key={item} value={item}>{item}</option>)}</select><span>{visible.length} {visible.length === 1 ? "номер" : visible.length < 5 ? "номера" : "номеров"}</span></div>
    <section className="issue-archive-grid" aria-label="Список выпусков">
      {visible.map((issue) => <CardComposable as="article" className="issue-archive-card" key={issue.id}>
        <Link href={`/newspaper/issues/${issue.slug}`} className="issue-archive-cover" aria-label={`Подробнее: ${issue.numberLabel}`}>
          <Image src={withBasePath(issue.cover.src)} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1050px) 44vw, 340px" style={{ objectFit: "cover", objectPosition: `${(issue.cover.focalPoint?.x ?? 0.5) * 100}% ${(issue.cover.focalPoint?.y ?? 0.5) * 100}%` }} />
          <span className="issue-cover-shade" aria-hidden="true" />
          <span className="issue-cover-label">Архивная карточка</span><strong>{issue.numberLabel}</strong>
        </Link>
        <div className="issue-archive-copy"><p className="eyebrow">{new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "Europe/Moscow" }).format(new Date(issue.publishedAt))}</p><h2><Link href={`/newspaper/issues/${issue.slug}`}>{issue.title}</Link></h2><p>{issue.description}</p><Link className="issue-archive-link" href={`/newspaper/issues/${issue.slug}`}>О номере <span aria-hidden="true">→</span></Link></div>
      </CardComposable>)}
      {visible.length === 0 && <p className="empty-state">В макете пока нет выпусков за этот год.</p>}
    </section>
    <p className="archive-source-note">Иллюстрации карточек — фотографии редакционного макета, а не оригинальные обложки. Содержание и метаданные подтверждены ссылками на сайт издателя.</p>
  </>;
}

function IssueDetailView({ issue }: { issue: Issue }) {
  const date = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "Europe/Moscow" }).format(new Date(issue.publishedAt));
  return <article className="issue-detail-page">
    <p className="eyebrow"><Link href="/newspaper/archive">Архив номеров</Link> · {date}</p>
    <Headline headingAs="h1" className="route-title">{issue.numberLabel}</Headline>
    <p className="route-lead">{issue.title}</p>
    <div className="issue-detail">
      <div className="issue-cover issue-cover--archive"><Image src={withBasePath(issue.cover.src)} alt="" fill sizes="(max-width: 760px) 80vw, 360px" style={{ objectFit: "cover", objectPosition: `${(issue.cover.focalPoint?.x ?? 0.5) * 100}% ${(issue.cover.focalPoint?.y ?? 0.5) * 100}%` }} /><span className="issue-cover-shade" aria-hidden="true" /><span>Архивная карточка</span><strong>{issue.numberLabel}</strong><small>Иллюстрация · не оригинальная обложка</small></div>
      <div className="issue-detail-copy"><DemoLabel /><p>{issue.description}</p><h2>Выпуск в содержании</h2><ul>{issue.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="issue-actions"><a className="issue-source-link" href={issue.sourceUrl} target="_blank" rel="noreferrer">{issue.sourceLabel} <span aria-hidden="true">↗</span></a><Button href={withBasePath("/subscription")}>Подписка и доступ</Button></div><p className="archive-source-note">Эта страница — макет нового архива. Источник издателя откроется в новой вкладке; условия доступа могут отличаться.</p></div>
    </div>
  </article>;
}

function RichPublicationView({ item, longRead }: { item: Publication; longRead?: LongReadPage }) {
  return <article className="detail-article">
    <p className="eyebrow"><Link href={item.kind === "technology" ? "/technologies" : item.kind === "article" ? "/articles" : "/news"}>{item.category?.name ?? "Материалы"}</Link></p>
    <Headline headingAs="h1" className="route-title article-title">{item.title}</Headline>
    <p className="detail-meta">{new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "Europe/Moscow" }).format(new Date(item.publishedAt))} · {item.authors[0]?.name} · демо-материал</p>
    <DemoLabel />
    {longRead && <>
      <p className="article-dek">{longRead.dek}</p>
      {item.image && <figure className="detail-figure"><Image src={withBasePath(item.image.src)} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(max-width: 830px) 100vw, 830px" /><figcaption>Фото: <a href={item.image.sourceUrl} target="_blank" rel="noreferrer">{item.image.credit}</a> · Unsplash License</figcaption></figure>}
      {item.lead && <TextBlock className="detail-lead">{item.lead}</TextBlock>}
      <div className="long-read-content">
        {longRead.intro.map((paragraph, index) => <p key={`intro-${index}`} className="article-paragraph">{paragraph}</p>)}
        {longRead.sections.map((section) => <section key={section.heading} className="article-section"><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, index) => <p key={index} className="article-paragraph">{paragraph}</p>)}{section.subsections?.map((subsection) => <section key={subsection.heading} className="article-subsection"><h3>{subsection.heading}</h3>{subsection.paragraphs.map((paragraph, index) => <p key={index} className="article-paragraph">{paragraph}</p>)}{subsection.bullets && <ul>{subsection.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}</section>)}
        {longRead.modules.map((module, index) => <EditorialModuleView key={`${module.type}-${index}`} module={module} />)}
        <div className="long-read-end"><p>Эта публикация — демонстрационный материал. Содержание, подписи и статусы требуют проверки редакцией.</p><Link href="/multimedia">О мультимедийных форматах →</Link></div>
      </div>
    </>}
    {!longRead && <TextBlock className="detail-copy">Материал подготовлен как демонстрационная структура и не содержит проверенных медицинских рекомендаций или утверждений о реальных событиях.</TextBlock>}
    <div className="detail-tags" aria-label="Метки материала">{item.tags.map((tag) => <Link key={tag} href={`/topics?tag=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div>
  </article>;
}

function RichInformationView({ page }: { page: InformationPage }) {
  return <article className={`information-page${page.slug === "information-page-example" ? " information-page--example" : ""}`}>
    <p className="eyebrow">{page.slug === "information-page-example" ? "Пример структуры · демонстрационный контент" : "Информация · макет страницы"}</p>
    <Headline headingAs="h1" className="route-title">{page.title}</Headline>
    <p className="route-lead">{page.lead}</p>
    <DemoLabel />
    <nav className="information-toc" aria-label="Содержание страницы">
      <p className="eyebrow">На этой странице</p>
      <ol>{page.sections.map((section, index) => <li key={section.heading}>
        <a href={`#information-section-${index + 1}`}>{section.heading}</a>
        {section.subsections && <ul>{section.subsections.map((subsection, subsectionIndex) => <li key={subsection.heading}><a href={`#information-subsection-${index + 1}-${subsectionIndex + 1}`}>{subsection.heading}</a></li>)}</ul>}
      </li>)}</ol>
    </nav>
    <div className="information-layout">
      <div className="information-sections">
        {page.sections.map((section, index) => <section id={`information-section-${index + 1}`} key={section.heading} className="information-section"><span className="information-index">{String(index + 1).padStart(2, "0")}</span><div><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.subsections?.map((subsection, subsectionIndex) => {
          const Heading = subsection.level === 4 ? "h4" : "h3";
          return <section id={`information-subsection-${index + 1}-${subsectionIndex + 1}`} key={subsection.heading} className={`information-subsection information-subsection--h${subsection.level}`}><Heading>{subsection.heading}</Heading>{subsection.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{subsection.bullets && <ul>{subsection.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>;
        })}</div></section>)}
        {page.modules?.map((module, index) => <EditorialModuleView key={`${module.type}-${index}`} module={module} />)}
      </div>
      <aside className="information-aside"><p className="eyebrow">В этой версии</p><strong>Демонстрационная страница</strong><p>Контент и сведения подготовлены для проверки структуры интерфейса и нуждаются в редакционном подтверждении.</p>{page.cta && <Link href={page.cta.href}>{page.cta.label} <span aria-hidden="true">→</span></Link>}</aside>
    </div>
  </article>;
}

type AccountMode = "login" | "register" | "reset";

function AccountView({ state }: { state?: string }) {
  const [mode, setMode] = useState<AccountMode>(state === "register" ? "register" : "login");
  const [notice, setNotice] = useState("");
  const titles: Record<AccountMode, string> = { login: "Вход в аккаунт", register: "Создать аккаунт", reset: "Восстановить пароль" };

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (mode === "register") {
      const password = form.elements.namedItem("password") as HTMLInputElement | null;
      const confirmation = form.elements.namedItem("password-confirmation") as HTMLInputElement | null;
      if (password?.value !== confirmation?.value) {
        setNotice("Пароли не совпадают. Проверьте оба поля.");
        confirmation?.focus();
        return;
      }
    }
    const message = mode === "login"
      ? "Поля проверены. Реальная авторизация в демонстрационной версии не подключена."
      : mode === "register"
        ? "Форма проверена. Аккаунт не создан, данные не отправлены и не сохранены."
        : "Форма проверена. Письмо не отправлено: почтовый сервис не подключён.";
    form.reset();
    setNotice(message);
  }

  return <>
    <p className="eyebrow">Личный кабинет</p><Headline headingAs="h1" className="route-title">{titles[mode]}</Headline>
    <section className="account-panel">
      <DemoLabel />
      <p className="editorial-copy">Форма работает локально для проверки интерфейса. Введённые данные не отправляются и не сохраняются.</p>
      <div className="account-tabs" role="group" aria-label="Сценарий аккаунта">
        <button type="button" aria-pressed={mode === "login"} onClick={() => { setMode("login"); setNotice(""); }}>Войти</button>
        <button type="button" aria-pressed={mode === "register"} onClick={() => { setMode("register"); setNotice(""); }}>Регистрация</button>
        <button type="button" aria-pressed={mode === "reset"} onClick={() => { setMode("reset"); setNotice(""); }}>Забыли пароль?</button>
      </div>
      <form className="account-form" onSubmit={submit}>
        {mode === "register" && <label>Имя<input name="name" type="text" autoComplete="name" required /></label>}
        <label>Электронная почта<input name="email" type="email" autoComplete="email" required /></label>
        {mode !== "reset" && <label>Пароль<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /></label>}
        {mode === "register" && <label>Повторите пароль<input name="password-confirmation" type="password" autoComplete="new-password" minLength={8} required /></label>}
        {mode === "register" && <>
          <label>Место работы или учёбы <span>(необязательно)</span><input name="institution" type="text" autoComplete="organization" /></label>
          <label className="checkbox-row"><input name="privacy-consent" type="checkbox" required /><span>Я ознакомился с <Link href="/legal/privacy">макетом политики конфиденциальности</Link></span></label>
          <label className="checkbox-row"><input name="terms-consent" type="checkbox" required /><span>Я принимаю <Link href="/legal/terms">макет пользовательского соглашения</Link></span></label>
          <label className="checkbox-row"><input name="newsletter" type="checkbox" /><span>Получать редакционные новости</span></label>
        </>}
        <button type="submit" className="plain-button">{mode === "login" ? "Проверить вход" : mode === "register" ? "Проверить регистрацию" : "Проверить форму восстановления"}</button>
      </form>
      {notice && <p className="form-status" role="status" aria-live="polite">{notice}</p>}
    </section>
  </>;
}

function IssueView({ view }: { view: RouteView }) {
  if (view.issue) return <IssueDetailView issue={view.issue} />;
  if (view.type === "reader") {
    const hasAccess = view.state === "subscription" || view.state === "owned";
    return <><p className="eyebrow">Архив номеров / {view.state === "owned" ? "покупка" : "подписка"}</p><Headline headingAs="h1" className="route-title">Чтение номера</Headline><div className="reader-panel"><DemoLabel />{hasAccess ? <><p>Демо-доступ включён для сценария «{view.state === "owned" ? "приобретённый номер" : "подписка"}».</p><p>Сам PDF не приложен. Платный или защищённый файл в прототипе не публикуется.</p></> : <><p>Для чтения номера требуется подписка или доступ к архиву.</p><p>Авторизация и проверка прав не подключены, поэтому демонстрационный PDF недоступен.</p><Button href={withBasePath("/subscription")}>О подписке</Button> <Button href={withBasePath("/account")}>Войти</Button></>}</div></>;
  }
  if (view.state === "buy") return <><p className="eyebrow">Архив номеров</p><Headline headingAs="h1" className="route-title">Доступ к выпуску</Headline><div className="reader-panel"><DemoLabel /><p>В этом прототипе нет цены, оформления заказа или платёжного провайдера.</p><Button href={withBasePath("/newspaper/issues/demo-issue")}>Вернуться к описанию выпуска</Button></div></>;
  return <><p className="eyebrow">Газета / архив</p><Headline headingAs="h1" className="route-title">Последний номер: демо-макет</Headline><div className="issue-detail"><div className="issue-cover"><span>МАКЕТ НОМЕРА</span><strong>МЕДИЦИНСКАЯ<br />ГАЗЕТА</strong></div><div><DemoLabel /><p>Показана только структура выпуска. Даты, состав и содержание реальных номеров не добавлены.</p><div className="issue-actions"><Button href={withBasePath("/newspaper/issues/demo-issue?intent=buy")}>Показать сценарий покупки</Button><Button href={withBasePath("/newspaper/issues/demo-issue/read?viewer=none")} size="small">Открыть чтение</Button></div><p className="scenario-links">Сценарии доступа: <Link href="/newspaper/issues/demo-issue/read?viewer=subscription">подписка</Link> · <Link href="/newspaper/issues/demo-issue/read?viewer=owned">архив</Link></p></div></div></>;
}

function ContactView() {
  const [submitted, setSubmitted] = useState(false);
  return <><p className="eyebrow">Обратная связь</p><Headline headingAs="h1" className="route-title">Контакты</Headline><DemoLabel /><section id="feedback" className="contact-panel"><p>Контактные адреса требуют подтверждения владельцем издания. Форма показывает локальный сценарий и ничего не отправляет.</p><form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); event.currentTarget.reset(); }}>
    <label htmlFor="contact-name">Ваше имя</label><input id="contact-name" name="name" type="text" autoComplete="name" required />
    <label htmlFor="contact-email">Электронная почта</label><input id="contact-email" name="email" type="email" autoComplete="email" required />
    <label htmlFor="contact-topic">Тема обращения</label><select id="contact-topic" name="topic" defaultValue="editorial"><option value="editorial">Вопрос редакции</option><option value="technical">Технический вопрос</option><option value="materials">Предложение материала</option></select>
    <label htmlFor="contact-message">Текст обращения</label><textarea id="contact-message" name="message" rows={5} minLength={10} required placeholder="В демо-режиме содержание не отправляется." />
    <button type="submit" className="plain-button">Проверить демонстрационную форму</button>
  </form>{submitted && <p role="status" className="form-status">Форма проверена. Обращение не отправлено и не сохранено.</p>}</section></>;
}

function AuthorsView() {
  const authors = [...new Set(getAllPublications().flatMap((item) => item.authors.map((author) => author.name)))];
  return <><p className="eyebrow">Редакция и авторы</p><Headline headingAs="h1" className="route-title">Наши авторы</Headline><DemoLabel /><ul className="author-list">{authors.map((author) => <li key={author}><strong>{author}</strong><span>Демо-профиль · биография и контакты не указаны</span></li>)}</ul></>;
}

function SitemapView() {
  const links: { label: string; href: string }[] = SITE_NAVIGATION.map((item) => ({ label: item.label, href: item.href }));
  FOOTER_LINK_GROUPS.forEach((group) => group.links.forEach((link) => links.push({ label: link.label, href: link.href })));
  return <><Headline headingAs="h1" className="route-title">Карта сайта</Headline><ul className="sitemap-list">{links.map((link, index) => <li key={`${link.href}-${index}`}><Link href={link.href}>{link.label}</Link></li>)}</ul></>;
}

export function RoutePage({ view: staticView, generatedAt }: { view: RouteView; generatedAt: string }) {
  const router = useRouter();
  const queryString = useSyncExternalStore(
    (notify) => {
      router.events.on("routeChangeComplete", notify);
      return () => router.events.off("routeChangeComplete", notify);
    },
    () => router.asPath.split("?")[1] ?? "",
    () => "",
  );
  const query = Object.fromEntries(new URLSearchParams(queryString).entries()) as QueryValues;
  const view = viewWithQuery(staticView, query);
  let content;
  switch (view.type) {
    case "search": content = <SearchView view={view} />; break;
    case "topics": content = <TopicIndexView view={view} />; break;
    case "issueArchive": content = <IssueArchiveView issues={view.issues ?? []} />; break;
    case "publication": content = view.publication ? <RichPublicationView item={view.publication} longRead={view.longRead} /> : null; break;
    case "document": content = view.document ? <article className="document-detail"><p className="eyebrow">Правотека · демонстрационная запись</p><Headline headingAs="h1" className="route-title">{view.document.title}</Headline><DemoLabel /><p className="detail-meta">Источник: {view.document.source} · {view.document.documentNumber ?? "номер не указан"} · Файл не приложен</p><TextBlock className="editorial-copy">{view.document.description}</TextBlock><section className="document-detail-section"><h2>Сведения о записи</h2><p>Карточка показывает структуру метаданных для будущего каталога. Нормативный текст, даты действия и юридические последствия в этой демонстрационной записи не приводятся.</p><p>Перед публикацией источник, редакционная проверка, версия документа и права на размещение должны быть подтверждены. Эта страница не заменяет первичный официальный документ.</p><Link href="/pravoteka">Вернуться в Правотеку</Link></section></article> : null; break;
    case "listing": content = <><p className="eyebrow">Раздел</p><Headline headingAs="h1" className="route-title">{view.title}</Headline><p className="route-lead">{view.description}</p><DemoLabel /><TopicFilters view={view} />{view.documents?.length ? <div className="document-list">{view.documents.map((document) => <article key={document.id} className="document-card"><p className="eyebrow">Демо-запись · {document.documentNumber ?? "номер не указан"}</p><h2><Link href={`/pravoteka/${document.slug}`}>{document.title}</Link></h2><p>{document.description}</p><small>{document.source} · файл не приложен</small><Link className="document-card-link" href={`/pravoteka/${document.slug}`}>Открыть карточку</Link></article>)}</div> : view.items?.length ? <div className="route-publication-list"><PublicationList items={view.items} /></div> : <p className="empty-state">В демонстрационной коллекции пока нет материалов для этого раздела.</p>}</>; break;
    case "issue": case "reader": content = <IssueView view={view} />; break;
    case "account": content = <AccountView key={view.state ?? "login"} state={view.state} />; break;
    case "contact": content = <ContactView />; break;
    case "authors": content = <AuthorsView />; break;
    case "sitemap": content = <SitemapView />; break;
    case "information": content = view.informationPage ? <RichInformationView page={view.informationPage} /> : null; break;
    case "text": content = <section id={view.title === "О газете" ? "about" : undefined}><p className="eyebrow">Информация</p><Headline headingAs="h1" className="route-title">{view.title}</Headline><DemoLabel /><TextBlock className="route-lead">{view.description}</TextBlock>{view.href && <Button href={withBasePath(view.href)}>Перейти в раздел</Button>}<ul className="plain-link-list">{getDocuments().slice(0, 2).map((document) => <li key={document.id}><Link href={`/pravoteka/${document.slug}`}>{document.title}</Link></li>)}</ul></section>; break;
    default: content = <><Headline headingAs="h1" className="route-title">Страница не найдена</Headline><TextBlock className="editorial-copy">Проверьте адрес или вернитесь к разделам из меню.</TextBlock><Button href={withBasePath("/")}>На главную</Button></>;
  }
  return <SiteLayout generatedAt={generatedAt}><Head><title>{view.title} — Медицинская газета</title><meta name="description" content={view.description ?? "Демонстрационная страница проекта «Медицинская газета»."} /></Head><main id="main-content" className="page-container route-main"><Breadcrumbs title={view.title} />{content}</main></SiteLayout>;
}
