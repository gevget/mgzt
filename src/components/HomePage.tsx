import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useSyncExternalStore } from "react";
import { Button, Cell, Grid, Headline, TextBlock } from "newskit";
import type { HomeData } from "@/types/content";
import { EditorialCard, PublicationList, SectionHeading, SectionRule } from "@/components/Editorial";
import { CardVariantShowcase } from "@/components/CardVariantShowcase";
import { SiteLayout } from "@/components/SiteChrome";
import { withBasePath } from "@/lib/sitePath";

function LeadCarousel({ items }: { items: HomeData["slides"] }) {
  const [active, setActive] = useState(0);
  const slide = items[active];
  const previous = () => setActive((current) => (current - 1 + items.length) % items.length);
  const next = () => setActive((current) => (current + 1) % items.length);
  const href = `/news/${slide.slug}`;

  return <section className="lead-carousel" aria-roledescription="карусель" aria-label="Главные темы">
    <div className="lead-carousel-copy">
      <Link href={`/news?category=${encodeURIComponent(slide.category?.slug ?? "")}`} className="eyebrow">{slide.category?.name}</Link>
      <Headline headingAs="h1" className="lead-carousel-title"><Link href={href}>{slide.title}</Link></Headline>
      <p className="lead-carousel-lead editorial-copy">{slide.lead}</p>
      <div className="lead-carousel-meta"><time dateTime={slide.publishedAt}>{new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" }).format(new Date(slide.publishedAt))}</time><span>Демо-материал редакции</span></div>
      <div className="carousel-controls">
        <button type="button" className="carousel-arrow" onClick={previous} aria-label="Предыдущий материал">←</button>
        <span aria-live="polite" className="carousel-count">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button type="button" className="carousel-arrow" onClick={next} aria-label="Следующий материал">→</button>
        <div className="carousel-dots" aria-label="Выбрать материал">{items.map((item, index) => <button key={item.id} type="button" aria-label={`Материал ${index + 1}: ${item.title}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)} />)}</div>
      </div>
    </div>
    <Link href={href} className="lead-carousel-image">
      {slide.image && <Image key={slide.image.id} src={withBasePath(slide.image.src)} alt="" fill preload={active === 0} fetchPriority={active === 0 ? "high" : "auto"} sizes="(max-width: 760px) 100vw, 58vw" style={{ objectFit: "cover", objectPosition: `${(slide.image.focalPoint?.x ?? 0.5) * 100}% ${(slide.image.focalPoint?.y ?? 0.5) * 100}%` }} />}
      <span className="image-credit">Фото: {slide.image?.credit}</span>
    </Link>
  </section>;
}

function NewsColumns({ data }: { data: HomeData }) {
  return <section className="news-columns" aria-label="Новости и редакционные подборки">
    <aside className="news-side news-side--editors">
      <SectionHeading title="Выбор редакции" href="/news?collection=editors-picks" />
      <PublicationList items={data.editorPicks} compact />
    </aside>
    <div className="news-center">
      <SectionHeading title="Главное" href="/news" linkLabel="Архив новостей" />
      <EditorialCard item={data.mainNews} variant="standard" />
      <div className="secondary-news-grid">{data.secondaryNews.map((item) => <EditorialCard key={item.id} item={item} variant="compact" image={false} />)}</div>
      <SectionHeading title="Последние новости" href="/news" />
      <PublicationList items={data.latestNews} compact />
    </div>
    <aside className="news-side news-side--trends">
      <SectionHeading title="Тренды" href="/news?collection=trending" />
      {data.trends.map((item, index) => <div className="trend-item" key={item.id}><span className="trend-number">{String(index + 1).padStart(2, "0")}</span><EditorialCard item={item} variant="compact" image={false} /></div>)}
    </aside>
  </section>;
}

function DemoAdvertisementSlots({ data, preview }: { data: HomeData["ads"]; preview: boolean }) {
  if (!preview) return null;
  const banner = data.find((ad) => ad.placement === "home-banner-01");
  const ear = data.find((ad) => ad.placement === "desktop-right-ear");
  return <>
    {banner && <aside className="ad-slot" aria-label="Рекламное место, демонстрационный макет"><span>Реклама</span><small>Демо-размещение · формат 8:1 · без рекламодателя</small></aside>}
    {ear && <aside className="ad-ear" aria-label="Боковое рекламное место, демонстрационный макет"><span>Реклама</span><strong>Вертикальное место</strong><small>120 × 300<br />Демо-макет</small></aside>}
  </>;
}

function ArticlesSection({ items }: { items: HomeData["articles"] }) {
  return <section className="home-section" id="articles">
    <SectionHeading title="Статьи" href="/articles" />
    <Grid className="article-grid" xsColumnGutter="16px" mdColumnGutter="24px" xlColumnGutter="24px" xsRowGutter="24px">
      {items.map((item) => <Cell key={item.id} xs={12} sm={6} xl={3}><EditorialCard item={item} variant="standard" imageSizes="(max-width: 760px) 34vw, (max-width: 1050px) 50vw, 290px" /></Cell>)}
    </Grid>
  </section>;
}

function AboutSection({ data }: { data: HomeData["about"] }) {
  return <section className="about-section" id="about">
    <div className="about-image"><Image src={withBasePath(data.image.src)} alt={data.image.alt} fill sizes="(max-width: 760px) 100vw, 42vw" style={{ objectFit: "cover" }} /><span className="image-credit">Фото: {data.image.credit}</span></div>
    <div className="about-copy"><span className="eyebrow">Об издании</span><h2 className="about-heading">Слово о газете</h2>{data.text.map((paragraph) => <TextBlock key={paragraph} className="about-paragraph">{paragraph}</TextBlock>)}<Link href="/newspaper#about">Подробнее об издании →</Link></div>
  </section>;
}

function LegalSection({ data }: { data: HomeData["legalDocs"] }) {
  return <section className="home-section legal-section">
    <SectionHeading title="Правотека" href="/pravoteka" />
    <Grid className="legal-grid" xsColumnGutter="18px" mdColumnGutter="24px" xlColumnGutter="24px" xsRowGutter="16px">
      {data.slice(0, 4).map((doc) => <Cell key={doc.id} xs={12} md={6} xl={3}><article className="legal-card"><span className="eyebrow">Демо-запись</span><Link href={`/pravoteka/${doc.slug}`}>{doc.title}</Link><p>{doc.description}</p><small>{doc.source} · файл не приложен</small></article></Cell>)}
    </Grid>
  </section>;
}

function TechnologySection({ items }: { items: HomeData["technologies"] }) {
  return <section className="home-section technology-section">
    <SectionHeading title="Новые технологии" href="/technologies" />
    <Grid className="technology-grid" xsColumnGutter="18px" mdColumnGutter="24px" xlColumnGutter="24px" xsRowGutter="22px">
      {items.map((item) => <Cell key={item.id} xs={12} md={6} xl={4}><EditorialCard item={item} imageSizes="(max-width: 760px) 34vw, (max-width: 1050px) 50vw, 380px" /></Cell>)}
    </Grid>
  </section>;
}

function IssueSection({ issue }: { issue: HomeData["latestIssue"] }) {
  return <section className="issue-section">
    <Link className="home-issue-cover" href={`/newspaper/issues/${issue.slug}`}>
      <Image src={withBasePath(issue.cover.src)} alt="" fill sizes="(max-width: 760px) 34vw, 260px" style={{ objectFit: "cover", objectPosition: `${(issue.cover.focalPoint?.x ?? 0.5) * 100}% ${(issue.cover.focalPoint?.y ?? 0.5) * 100}%` }} />
      <span className="issue-cover-shade" aria-hidden="true" /><span>Текущий номер</span><strong>МЕДИЦИНСКАЯ<br />ГАЗЕТА</strong><small>{issue.numberLabel} · иллюстрация к архивной карточке</small>
    </Link>
    <div className="issue-copy"><span className="eyebrow">Последний номер · {new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "Europe/Moscow" }).format(new Date(issue.publishedAt))}</span><Headline headingAs="h2">{issue.title}</Headline><TextBlock className="editorial-copy issue-description">{issue.description}</TextBlock><div className="issue-actions"><Button href={withBasePath(`/newspaper/issues/${issue.slug}`)}>О номере</Button><Button href={withBasePath("/newspaper/archive")} size="small">Все выпуски</Button></div></div>
  </section>;
}

function QuotesSection({ quotes }: { quotes: HomeData["quotes"] }) {
  return <section className="home-section quotes-section"><SectionHeading title="Цитаты" />
    <Grid className="quotes-grid" xsColumnGutter="20px" mdColumnGutter="24px" xlColumnGutter="24px" xsRowGutter="20px">
      {quotes.map((quote) => <Cell key={quote.id} xs={12} md={4}><blockquote><p>«{quote.text}»</p><footer>{quote.speaker.name} <span>· демо-контент</span></footer></blockquote></Cell>)}
    </Grid>
  </section>;
}

export function HomePage({ data, generatedAt, previewAds }: { data: HomeData; generatedAt: string; previewAds: boolean }) {
  const router = useRouter();
  const queryPreviewAds = useSyncExternalStore(
    (notify) => {
      router.events.on("routeChangeComplete", notify);
      return () => router.events.off("routeChangeComplete", notify);
    },
    () => new URLSearchParams(router.asPath.split("?")[1] ?? "").get("previewAds") === "1",
    () => false,
  );

  const showAds = previewAds || queryPreviewAds || process.env.NODE_ENV !== "production";

  return <SiteLayout generatedAt={generatedAt}>
    <Head><title>Медицинская газета — профессиональное издание</title><meta name="description" content="Демонстрационная главная страница профессионального медицинского издания." /><meta property="og:title" content="Медицинская газета" /><meta property="og:description" content="Редакционный прототип главной страницы." /></Head>
    <main id="main-content" className="page-container home-main">
      <LeadCarousel items={data.slides} />
      <NewsColumns data={data} />
      <DemoAdvertisementSlots data={data.ads} preview={showAds} />
      <ArticlesSection items={data.articles} />
      <AboutSection data={data.about} />
      <LegalSection data={data.legalDocs} />
      <TechnologySection items={data.technologies} />
      <IssueSection issue={data.latestIssue} />
      <QuotesSection quotes={data.quotes} />
      <CardVariantShowcase items={data.cardShowcase} />
      <SectionRule />
    </main>
  </SiteLayout>;
}
