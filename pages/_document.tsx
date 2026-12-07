import { createElement, type ComponentType, type ReactNode } from "react";
import createEmotionServer from "@emotion/server/create-instance";
import type { EmotionCache } from "@emotion/react";
import createCache from "@/lib/createEmotionCache";
import { withBasePath } from "@/lib/sitePath";
import Document, {
  Head,
  Html,
  Main,
  NextScript,
  type DocumentContext,
  type DocumentInitialProps,
} from "next/document";

type MedGazetaDocumentProps = DocumentInitialProps & {
  emotionStyleTags?: ReactNode[];
};

export default class MedGazetaDocument extends Document<MedGazetaDocumentProps> {
  static async getInitialProps(
    context: DocumentContext,
  ): Promise<MedGazetaDocumentProps> {
    const cache = createCache();
    const { extractCriticalToChunks } = createEmotionServer(cache);
    const originalRenderPage = context.renderPage;

    context.renderPage = () =>
      originalRenderPage({
        enhanceApp: (App) => {
          const AppWithEmotionCache = App as ComponentType<Record<string, unknown>>;
          return function EnhanceApp(props: Record<string, unknown>) {
            return createElement(AppWithEmotionCache, {
              ...props,
              emotionCache: cache as EmotionCache,
            });
          };
        },
      });

    const initialProps = await Document.getInitialProps(context);
    const emotionChunks = extractCriticalToChunks(initialProps.html);

    return {
      ...initialProps,
      emotionStyleTags: emotionChunks.styles.map((style) =>
        createElement("style", {
          key: style.key,
          "data-emotion": `${style.key} ${style.ids.join(" ")}`,
          dangerouslySetInnerHTML: { __html: style.css },
        }),
      ),
    };
  }

  render() {
    return (
      <Html lang="ru">
        <Head>
          <link rel="icon" href={withBasePath("/assets/logo-medgazeta.png")} type="image/png" />
          <link rel="preload" href={withBasePath("/fonts/golos-text-cyrillic-wght-normal.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href={withBasePath("/fonts/golos-text-latin-wght-normal.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href={withBasePath("/fonts/literata-cyrillic-wght-normal.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href={withBasePath("/fonts/literata-latin-wght-normal.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
          {this.props.emotionStyleTags}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
