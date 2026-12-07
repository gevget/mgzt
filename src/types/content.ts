export type ContentKind = "news" | "article" | "technology";

export type Asset = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: { x: number; y: number };
  credit: string;
  sourceUrl: string;
  license: "Unsplash License";
  decorative?: boolean;
};

export type AuthorRef = {
  id: string;
  slug?: string;
  name: string;
  role?: string;
  photo?: Asset;
};

export type CategoryRef = { slug: string; name: string };

export type Publication = {
  id: string;
  slug: string;
  kind: ContentKind;
  title: string;
  lead?: string;
  publishedAt: string;
  category?: CategoryRef;
  authors: AuthorRef[];
  image?: Asset;
  tags: string[];
  isDemo: true;
};

export type LibraryDocument = {
  id: string;
  slug: string;
  title: string;
  documentNumber?: string;
  adoptedAt?: string;
  publishedAt?: string;
  source: string;
  description: string;
  fileFormat?: "PDF" | "DOC" | "DOCX";
  fileUrl?: string;
  isDemo: true;
};

export type Issue = {
  id: string;
  slug: string;
  numberLabel: string;
  publishedAt: string;
  title: string;
  description: string;
  highlights: string[];
  sourceUrl: string;
  sourceLabel: string;
  cover: Asset;
  purchasable: false;
  isDemo: true;
};

export type EditorialTopic = {
  slug: string;
  name: string;
  description: string;
  count: number;
};

export type EditorialTag = { name: string; count: number };

export type Quote = {
  id: string;
  text: string;
  speaker: AuthorRef;
  isDemo: true;
};

export type AdPlacement = "home-banner-01" | "desktop-right-ear";

export type Ad = {
  id: string;
  placement: AdPlacement;
  enabled: boolean;
  destination?: string;
  advertiser: string;
  isDemo: true;
};

export type HomeData = {
  slides: Publication[];
  mainNews: Publication;
  secondaryNews: Publication[];
  latestNews: Publication[];
  editorPicks: Publication[];
  trends: Publication[];
  articles: Publication[];
  about: { text: string[]; image: Asset };
  legalDocs: LibraryDocument[];
  technologies: Publication[];
  cardShowcase: Publication[];
  latestIssue: Issue;
  quotes: Quote[];
  ads: Ad[];
};

export type SearchResult = {
  id: string;
  title: string;
  href: string;
  group: "Новости" | "Статьи" | "Правотека" | "Новые технологии";
  description: string;
  publishedAt?: string;
  author?: string;
};

export type SearchGroup = {
  name: SearchResult["group"];
  results: SearchResult[];
};

export type NavigationItem = { label: string; href: string };

export type InformationSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: Array<{
    heading: string;
    level: 3 | 4;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export type InformationPage = {
  slug: string;
  title: string;
  lead: string;
  sections: InformationSection[];
  modules?: EditorialModule[];
  cta?: { label: string; href: string };
  isDemo: true;
};

export type LongReadSection = {
  heading: string;
  paragraphs: string[];
  subsections?: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export type EditorialModule =
  | { type: "gallery"; heading: string; images: Asset[] }
  | { type: "image"; image: Asset; caption: string }
  | { type: "video"; heading: string; src: string; poster: Asset; caption: string }
  | { type: "audio"; heading: string; transcript: string; caption: string }
  | { type: "quote"; text: string; attribution: string }
  | { type: "stats"; heading: string; values: Array<{ value: string; label: string }>; note: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "callout"; heading: string; paragraphs: string[] }
  | { type: "summary"; heading: string; items: string[] }
  | { type: "steps"; heading: string; items: Array<{ heading: string; body: string }> }
  | { type: "faq"; heading: string; items: Array<{ question: string; answer: string }> }
  | { type: "link-list"; heading: string; items: Array<{ label: string; href: string; description: string }> };

export type LongReadPage = {
  publicationSlug: string;
  dek: string;
  intro: string[];
  sections: LongReadSection[];
  gallery: Asset[];
  videoPoster: Asset;
  quote: { text: string; attribution: string };
  table: { caption: string; headers: string[]; rows: string[][] };
  modules: EditorialModule[];
  isDemo: true;
};
