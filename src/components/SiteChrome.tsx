import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { Button, Drawer, IconButton, TextField } from "newskit";
import { FOOTER_LINK_GROUPS, SITE_NAVIGATION } from "@/data/mockRepository";
import { withBasePath } from "@/lib/sitePath";

export function DemoNotice() {
  return <div className="demo-notice" role="note">Демонстрационный макет · все материалы и сведения требуют редакционной проверки</div>;
}

function SearchForm({ onSubmit }: { onSubmit?: () => void }) {
  const router = useRouter();
  const query = typeof router.query.q === "string" ? router.query.q : "";

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.querySelector("input[name='q']") as HTMLInputElement | null;
    const trimmed = input?.value.trim() ?? "";
    void router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    onSubmit?.();
  }

  return (
    <form className="search-form" role="search" onSubmit={submit}>
      <TextField
        aria-label="Поиск по материалам"
        type="search"
        key={query}
        name="q"
        placeholder="Поиск по материалам"
        defaultValue={query}
        size="small"
        className="search-input"
      />
      <Button type="submit" size="small">Найти</Button>
    </form>
  );
}

export function SiteHeader({ generatedAt }: { generatedAt: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const date = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(generatedAt));
  const compactDate = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", weekday: "short", day: "numeric", month: "short" }).format(new Date(generatedAt));
  const time = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(generatedAt));

  return (
    <header className="site-header">
      <div className="utility-row page-container">
        <div className="utility-date"><span className="utility-date-full">{date}</span><span className="utility-date-compact">{compactDate}</span><time dateTime={generatedAt}>{time} МСК</time><span className="utility-weather">Погода: нет данных</span></div>
        <Link href="/account">Войти в аккаунт</Link>
      </div>
      <div className="masthead page-container">
        <div className="masthead-mobile-actions">
          <IconButton aria-label="Открыть меню" onClick={() => setDrawerOpen(true)} className="icon-button mobile-menu-button">☰</IconButton>
          <IconButton aria-label="Открыть поиск" onClick={() => setMobileSearchOpen((value) => !value)} className="icon-button mobile-search-button">⌕</IconButton>
        </div>
        <Link href="/" aria-label="Медицинская газета — главная" className="logo-link">
          <Image src={withBasePath("/assets/logo-medgazeta-horizontal.png")} alt="Медицинская газета" width={198} height={60} priority sizes="198px" />
        </Link>
        <div className="masthead-actions">
          <SearchForm />
          <Button href={withBasePath("/subscription")} size="small">Подписка</Button>
        </div>
      </div>
      {mobileSearchOpen && <div className="mobile-search page-container"><SearchForm onSubmit={() => setMobileSearchOpen(false)} /></div>}
      <nav className="desktop-nav page-container" aria-label="Основная навигация">
        {SITE_NAVIGATION.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <Drawer
        open={drawerOpen}
        onDismiss={() => setDrawerOpen(false)}
        ariaLabelledby="mobile-menu-title"
        placement="left"
        closePosition="none"
        overrides={{ panel: { size: "min(88vw, 360px)" } }}
      >
        <div className="mobile-drawer-content">
          <div className="drawer-heading"><strong id="mobile-menu-title">Разделы</strong><IconButton aria-label="Закрыть меню" onClick={() => setDrawerOpen(false)} className="icon-button">×</IconButton></div>
          <nav aria-label="Мобильная навигация">{SITE_NAVIGATION.map((item) => <Link key={item.href} href={item.href} onClick={() => setDrawerOpen(false)}>{item.label}</Link>)}</nav>
          <Link className="drawer-login" href="/account" onClick={() => setDrawerOpen(false)}>Войти в аккаунт</Link>
        </div>
      </Drawer>
    </header>
  );
}

export function SiteFooter({ generatedAt }: { generatedAt: string }) {
  const year = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", year: "numeric" }).format(new Date(generatedAt));

  return <footer className="site-footer">
    <div className="page-container footer-inner">
      <div className="footer-masthead"><Link href="/" aria-label="Медицинская газета — на главную"><Image src={withBasePath("/assets/logo-medgazeta-horizontal.png")} alt="Медицинская газета" width={198} height={60} sizes="198px" /></Link><p>Профессиональное издание<br />Демонстрационная версия</p></div>
      <div className="footer-groups">{FOOTER_LINK_GROUPS.map((group) => <section key={group.title}><h2>{group.title}</h2><ul>{group.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></section>)}</div>
      <div className="footer-bottom">
        <span>© {year} · Демонстрационный макет «Медицинская газета»</span>
        <nav aria-label="Служебные ссылки">
          <Link href="/legal/privacy">Политика конфиденциальности</Link>
          <Link href="/legal/terms">Пользовательское соглашение</Link>
          <Link href="/sitemap">Карта сайта</Link>
        </nav>
      </div>
      <p className="footer-disclaimer">Информация и материалы в этом прототипе приведены для демонстрации интерфейса и требуют редакционной проверки.</p>
    </div>
  </footer>;
}

export function SiteLayout({ children, generatedAt }: { children: React.ReactNode; generatedAt: string }) {
  return <><a className="skip-link" href="#main-content">Перейти к содержанию</a><DemoNotice /><SiteHeader generatedAt={generatedAt} />{children}<SiteFooter generatedAt={generatedAt} /></>;
}
