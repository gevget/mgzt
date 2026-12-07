import type { GetStaticPaths, GetStaticProps } from "next";
import { RoutePage, type RouteView } from "@/components/RoutePage";
import {
  findSearchGroups,
  getDocumentBySlug,
  getDocuments,
  getAllPublications,
  getEditorialTags,
  getEditorialTopics,
  getIssueBySlug,
  getIssues,
  getInformationPage,
  getLongReadBySlug,
  getNewsCollection,
  getPublicationBySlug,
  getPublicationsByTag,
  getPublicationsByTopic,
  getPublicationsByKind,
} from "@/data/mockRepository";

type Props = { view: RouteView; generatedAt: string };
type RouteParams = Record<string, string | string[] | undefined>;
type RouteQuery = Record<string, string | string[] | undefined>;

function resolveRoute(params: RouteParams | undefined, query: RouteQuery): RouteView | null {
  const slugValue = params?.slug;
  const slug = Array.isArray(slugValue) ? slugValue : [];
  const path = `/${slug.join("/")}`;
  const first = slug[0];
  const second = slug[1];
  const third = slug[2];
  const queryValue = typeof query.q === "string" ? query.q : "";
  if (path === "/search") return { type: "search", title: "Поиск", query: queryValue, groups: findSearchGroups(queryValue) };
  if (path === "/topics") {
    const tag = typeof query.tag === "string" ? query.tag : undefined;
    if (tag) return { type: "listing", title: `Материалы по метке «${tag}»`, description: "Материалы всех форматов с выбранной редакционной меткой.", items: getPublicationsByTag(tag), topics: getEditorialTopics(), tags: getEditorialTags(), activeTag: tag, listingScope: "tag" };
    return { type: "topics", title: "Направления", topics: getEditorialTopics(), tags: getEditorialTags() };
  }
  if (path === "/news") {
    const category = typeof query.category === "string" ? query.category : undefined;
    const tag = typeof query.tag === "string" ? query.tag : undefined;
    const topics = getEditorialTopics();
    const activeTopic = topics.find((topic) => topic.slug === category);
    return {
      type: "listing",
      title: activeTopic ? `Новости: ${activeTopic.name}` : tag ? `Новости по метке «${tag}»` : "Все новости",
      description: "Новости и короткие редакционные материалы. Используйте направления или метки, чтобы сузить ленту.",
      items: getNewsCollection(typeof query.collection === "string" ? query.collection : undefined, category, tag),
      topics,
      listingScope: "news",
      ...(activeTopic ? { activeTopic: activeTopic.slug } : {}),
      ...(tag ? { activeTag: tag } : {}),
    };
  }
  if (first === "topics" && second) {
    const topic = getEditorialTopics().find((item) => item.slug === second);
    const items = getPublicationsByTopic(second);
    if (topic || items.length) {
      const name = topic?.name ?? items[0]?.category?.name ?? "Направление";
      const description = topic?.description ?? `Публикации редакционной рубрики «${name}».`;
      const topics = topic ? getEditorialTopics() : [...getEditorialTopics(), { slug: second, name, description, count: items.length }];
      return { type: "listing", title: name, description, items, topics, activeTopic: second, listingScope: "topic" };
    }
  }
  if (path === "/articles") return { type: "listing", title: "Статьи", description: "Тематические материалы для профессионального чтения.", items: getPublicationsByKind("article") };
  if (path === "/technologies") return { type: "listing", title: "Новые технологии", description: "Демонстрационные публикации о профессиональных пространствах и оборудовании.", items: getPublicationsByKind("technology") };
  if (path === "/pravoteka") return { type: "listing", title: "Правотека", description: "Каталог демонстрационных карточек с названиями, источниками и описаниями. Официальные документы и юридические тексты не приложены.", documents: getDocuments() };
  if (first === "news" || first === "articles" || first === "technologies") {
    const publication = second ? getPublicationBySlug(second) : undefined;
    const expectedKind = first === "news" ? "news" : first === "articles" ? "article" : "technology";
    if (publication?.kind === expectedKind) {
      const longRead = getLongReadBySlug(publication.slug);
      return {
        type: "publication",
        title: publication.title,
        description: publication.lead,
        publication,
        ...(longRead ? { longRead } : {}),
      };
    }
  }
  if (first === "pravoteka" && second) {
    const document = getDocumentBySlug(second);
    if (document) return { type: "document", title: document.title, description: document.description, document };
  }
  if (path === "/newspaper/archive") return { type: "issueArchive", title: "Архив номеров", description: "Подтверждённые примеры выпусков и ссылки на архив издателя.", issues: getIssues() };
  if (path === "/newspaper/issues/demo-issue/read") return { type: "reader", title: "Чтение демонстрационного номера", state: typeof query.viewer === "string" ? query.viewer : undefined };
  if (first === "newspaper" && second === "issues" && third && third !== "read") {
    const issue = getIssueBySlug(third);
    if (issue) return { type: "issue", title: `${issue.numberLabel} — ${issue.title}`, description: issue.description, issue };
  }
  if (["/newspaper", "/subscription", "/contests", "/clinical-guidelines", "/multimedia", "/information-page-example", "/legal/privacy", "/legal/terms"].includes(path)) {
    const informationPage = getInformationPage(slug.join("/"));
    if (informationPage) return { type: "information", title: informationPage.title, description: informationPage.lead, informationPage };
  }
  if (path === "/newspaper/issues/demo-issue") return { type: "issue", title: "Демонстрационный выпуск", state: typeof query.intent === "string" ? query.intent : undefined };
  if (path === "/newspaper/issues/demo-issue/read") return { type: "reader", title: "Чтение демонстрационного номера", state: typeof query.viewer === "string" ? query.viewer : undefined };
  if (path === "/account") return { type: "account", title: "Вход в аккаунт", state: typeof query.state === "string" ? query.state : undefined };
  if (path === "/contacts") return { type: "contact", title: "Контакты", description: "Контактная информация требует подтверждения." };
  if (path === "/authors") return { type: "authors", title: "Наши авторы" };
  if (path === "/sitemap") return { type: "sitemap", title: "Карта сайта" };
  return null;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const fixedPaths = [
    "search", "topics", "news", "articles", "technologies", "pravoteka",
    "newspaper/archive", "newspaper/issues/demo-issue", "newspaper/issues/demo-issue/read",
    "newspaper", "subscription", "contests", "clinical-guidelines", "multimedia",
    "information-page-example", "legal/privacy", "legal/terms", "account", "contacts", "authors", "sitemap",
  ];
  const topicSlugs = new Set([
    ...getEditorialTopics().map((topic) => topic.slug),
    ...getAllPublications().flatMap((publication) => publication.category ? [publication.category.slug] : []),
  ]);
  const topicPaths = [...topicSlugs].map((slug) => `topics/${slug}`);
  const publicationPaths = getAllPublications().map((publication) => {
    const section = publication.kind === "technology" ? "technologies" : publication.kind === "article" ? "articles" : "news";
    return `${section}/${publication.slug}`;
  });
  const documentPaths = getDocuments().map((document) => `pravoteka/${document.slug}`);
  const issuePaths = getIssues().map((issue) => `newspaper/issues/${issue.slug}`);
  const routeSlugs = [...new Set([...fixedPaths, ...topicPaths, ...publicationPaths, ...documentPaths, ...issuePaths])];
  return { paths: routeSlugs.map((path) => ({ params: { slug: path.split("/") } })), fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const view = resolveRoute(params ?? undefined, {});
  if (!view) return { notFound: true };
  const props = { view, generatedAt: new Date().toISOString() };
  return { props: JSON.parse(JSON.stringify(props)) as Props };
};

export default RoutePage;
