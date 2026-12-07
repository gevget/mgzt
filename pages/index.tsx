import type { GetStaticProps } from "next";
import { HomePage } from "@/components/HomePage";
import { getHomeData } from "@/data/mockRepository";
import type { HomeData } from "@/types/content";

export const getStaticProps: GetStaticProps<{ data: HomeData; generatedAt: string; previewAds: boolean }> = async () => ({
  props: {
    data: getHomeData(),
    generatedAt: new Date().toISOString(),
    previewAds: false,
  },
});

export default HomePage;
