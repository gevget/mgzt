import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CardComposable, Cell, Grid } from "newskit";
import { SectionHeading } from "@/components/Editorial";
import type { HomeData, Publication } from "@/types/content";
import { getCategoryHref } from "@/data/mockRepository";
import { withBasePath } from "@/lib/sitePath";

type Variant = {
  id: string;
  title: string;
  description: string;
  layout: string;
  count: number;
  startAt: number;
  presentation?: "overlay" | "horizontal" | "text";
};

const variants: Variant[] = [
  { id: "two-large", title: "Две крупные карточки", description: "Два материала с фотографией, лидом и рубрикой.", layout: "two-up", count: 2, startAt: 0 },
  { id: "four-grid", title: "Четыре равные карточки", description: "Ровная редакционная сетка для материалов одного уровня.", layout: "four-up", count: 4, startAt: 3 },
  { id: "five-grid", title: "Пять больших карточек", description: "Три широких материала сверху и две ещё более широкие карточки снизу.", layout: "five-up", count: 5, startAt: 7 },
  { id: "lead-stack", title: "Один материал и два коротких", description: "Крупный лид слева и две дополнительные истории справа.", layout: "lead-and-stack", count: 3, startAt: 2 },
  { id: "overlay-lead", title: "Большая фотография с затемнением", description: "Текст стоит поверх крупного фото; рядом остаются три второстепенных карточки.", layout: "overlay-feature", count: 4, startAt: 5, presentation: "overlay" },
  { id: "overlay-pair", title: "Две фотографии с наложенным текстом", description: "Два широких фотоматериала с градиентом для контраста заголовка.", layout: "overlay-pair", count: 2, startAt: 9, presentation: "overlay" },
  { id: "horizontal-list", title: "Горизонтальные карточки", description: "Компактный поток с фотографией слева и текстом справа.", layout: "horizontal-list", count: 4, startAt: 13, presentation: "horizontal" },
  { id: "photo-and-links", title: "Большая фотография и список", description: "Один визуальный материал сопровождается четырьмя быстрыми переходами.", layout: "photo-and-list", count: 5, startAt: 15 },
  { id: "three-column", title: "Три вертикальные карточки", description: "Крупное изображение, ясный заголовок и короткое описание в каждой колонке.", layout: "three-up", count: 3, startAt: 17 },
];

function itemHref(item: Publication) {
  const section = item.kind === "technology" ? "technologies" : item.kind === "article" ? "articles" : "news";
  return `/${section}/${item.slug}`;
}

function pickItems(items: Publication[], startAt: number, count: number) {
  if (!items.length) return [];
  return Array.from({ length: count }, (_, index) => items[(startAt + index) % items.length]);
}

function VariantCard({ item, index, presentation }: { item: Publication; index: number; presentation?: Variant["presentation"] }) {
  const href = itemHref(item);
  const image = presentation === "text" ? undefined : item.image;
  const fallbackLead = "Демонстрационная редакционная карточка для сравнения композиции и масштаба изображения.";

  return <CardComposable as="article" className={`variant-card variant-card--${presentation ?? "standard"} variant-card--item-${index + 1}`}>
    {image && <Link href={href} className="variant-card-image" tabIndex={-1} aria-hidden="true"><Image src={withBasePath(image.src)} alt="" fill sizes="(max-width: 760px) 90vw, (max-width: 1200px) 45vw, 360px" style={{ objectFit: "cover", objectPosition: `${(image.focalPoint?.x ?? 0.5) * 100}% ${(image.focalPoint?.y ?? 0.5) * 100}%` }} /></Link>}
    <div className="variant-card-copy">
      {item.category && <Link href={getCategoryHref(item.category.slug)} className="eyebrow">{item.category.name}</Link>}
      <h4><Link href={href}>{item.title}</Link></h4>
      <p>{item.lead ?? fallbackLead}</p>
      <small><time dateTime={item.publishedAt}>{new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date(item.publishedAt))}</time> · Демо-материал</small>
    </div>
  </CardComposable>;
}

function VariantRow({ variant, items, numberOverride }: { variant: Variant; items: Publication[]; numberOverride?: string }) {
  const selected = pickItems(items, variant.startAt, variant.count);
  const layoutPresentation = variant.presentation;

  return <section className="card-variant-row" aria-labelledby={`card-variant-${variant.id}`}>
    <header className="card-variant-heading">
      <span className="card-variant-number">{numberOverride ?? String(variants.indexOf(variant) + 1).padStart(2, "0")}</span>
      <div><h3 id={`card-variant-${variant.id}`}>{variant.title}</h3><p>{variant.description}</p></div>
      <small>{variant.count} {variant.count === 2 ? "карточки" : "карточек"}</small>
    </header>
    <div className={`card-variant-grid card-variant-grid--${variant.layout}`}>
      {selected.map((item, index) => {
        const presentation = variant.layout === "photo-and-list" && index > 0
          ? "text"
          : variant.layout === "lead-and-stack" && index > 0
            ? "horizontal"
            : layoutPresentation;
        return <VariantCard key={`${variant.id}-${item.id}-${index}`} item={item} index={index} presentation={presentation} />;
      })}
    </div>
  </section>;
}

export function CardVariantShowcase({ items }: { items: HomeData["cardShowcase"] }) {
  const [expanded, setExpanded] = useState(false);

  return <section className="home-section card-variation-lab" aria-label="Варианты редакционных блоков">
    <SectionHeading title="Варианты редакционных блоков" />
    <p className="card-variation-intro">После цитат собраны 9 способов показать материалы. Это рабочая витрина для сравнения сеток и карточек; каждая карточка ведёт на демонстрационную публикацию.</p>
    {!expanded && <VariantRow variant={variants[1]} items={items} numberOverride="01" />}
    <details className="card-variation-details" onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary><span>{expanded ? "Свернуть варианты" : "Развернуть все 9 вариантов"}</span><small>2, 3, 4 и 5 карточек · крупные фото · списки · затемнение</small></summary>
      {expanded && <Grid className="card-variation-grid" xsColumnGutter="0px" xsRowGutter="0px">
        {variants.map((variant) => <Cell key={variant.id} xs={12}><VariantRow variant={variant} items={items} /></Cell>)}
      </Grid>}
    </details>
  </section>;
}
