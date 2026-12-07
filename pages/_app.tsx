import { CacheProvider, type EmotionCache } from "@emotion/react";
import { NewsKitProvider } from "newskit";
import Head from "next/head";
import type { AppProps } from "next/app";
import createEmotionCache from "@/lib/createEmotionCache";
import { medGazetaTheme } from "@/theme";
import "@/styles/global.css";

const clientSideEmotionCache = createEmotionCache();

type MedGazetaAppProps = AppProps & { emotionCache?: EmotionCache };

export default function MedGazetaApp({
  Component,
  pageProps,
  emotionCache = clientSideEmotionCache,
}: MedGazetaAppProps) {
  return (
    <CacheProvider value={emotionCache}>
      <NewsKitProvider theme={medGazetaTheme}>
        <Head><meta name="robots" content="noindex, nofollow" /></Head>
        <Component {...pageProps} />
      </NewsKitProvider>
    </CacheProvider>
  );
}
