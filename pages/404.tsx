import Head from "next/head";
import Link from "next/link";
import { Headline, TextBlock } from "newskit";

export default function NotFoundPage() {
  return <><Head><title>Страница не найдена — Медицинская газета</title></Head><main className="error-page"><span className="eyebrow">404</span><Headline headingAs="h1" className="route-title">Страница не найдена</Headline><TextBlock>Проверьте адрес или вернитесь к разделам из меню.</TextBlock><Link href="/">На главную</Link></main></>;
}
