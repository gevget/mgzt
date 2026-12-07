import Link from "next/link";
import { Headline, TextBlock } from "newskit";

export default function ServerErrorPage() {
  return <main className="error-page"><Headline headingAs="h1">Временная ошибка</Headline><TextBlock>Не удалось открыть страницу. Попробуйте ещё раз или вернитесь к главной.</TextBlock><Link href="/">На главную</Link></main>;
}
