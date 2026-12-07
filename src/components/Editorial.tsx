import Image from "next/image";
import Link from "next/link";
import { CardComposable, Divider, Headline, TextBlock } from "newskit";
import type { Publication } from "@/types/content";
import { getCategoryHref } from "@/data/mockRepository";
import { withBasePath } from "@/lib/sitePath";

export function SectionHeading({ title, href, linkLabel = "Все материалы" }: { title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><Headline headingAs="h2" overrides={{ typographyPreset: "mgSectionTitle" }}>{title}</Headline>{href && <Link href={href}>{linkLabel} <span aria-hidden="true">→</span></Link>}</div>;
}

export function EditorialCard({ item, image = true, variant = "standard", imageSizes }: { item: Publication; image?: boolean; variant?: "standard" | "compact" | "horizontal"; imageSizes?: string }) {
  const href = item.kind === "technology" ? `/technologies/${item.slug}` : item.kind === "article" ? `/articles/${item.slug}` : `/news/${item.slug}`;
  return <CardComposable as="article" className={`editorial-card editorial-card--${variant}`}>
    {image && item.image && <Link href={href} className="card-image-link" tabIndex={-1} aria-hidden="true"><div className="card-image"><Image src={withBasePath(item.image.src)} alt="" fill sizes={imageSizes ?? "(max-width: 760px) 100vw, (max-width: 1050px) 60vw, 700px"} style={{ objectFit: "cover", objectPosition: `${(item.image.focalPoint?.x ?? 0.5) * 100}% ${(item.image.focalPoint?.y ?? 0.5) * 100}%` }} /></div></Link>}
    <div className="editorial-card-content">
      {item.category && <Link className="eyebrow" href={getCategoryHref(item.category.slug)}>{item.category.name}</Link>}
      <Link className="card-title" href={href}>{item.title}</Link>
      {variant !== "compact" && item.lead && <TextBlock className="card-lead editorial-copy">{item.lead}</TextBlock>}
      <div className="card-meta"><time dateTime={item.publishedAt}>{new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date(item.publishedAt))}</time><span>Демо-материал</span></div>
    </div>
  </CardComposable>;
}

export function PublicationList({ items, compact = false }: { items: Publication[]; compact?: boolean }) {
  return <div className={compact ? "publication-list publication-list--compact" : "publication-list"}>{items.map((item) => <EditorialCard key={item.id} item={item} image={!compact} variant={compact ? "compact" : "horizontal"} imageSizes="(max-width: 760px) 32vw, 280px" />)}</div>;
}

export function SectionRule() { return <div className="section-rule"><Divider /></div>; }
