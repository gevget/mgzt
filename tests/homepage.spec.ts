import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { appPath, getApp, gotoApp } from "./static-paths";
import { mkdir } from "node:fs/promises";

const screenshotWidths = [1920, 1440, 1280, 768, 390];

test("homepage renders on all specified widths without horizontal overflow and creates screenshots", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const width of screenshotWidths) {
    await page.setViewportSize({ width, height: width <= 768 ? 900 : 1080 });
    await gotoApp(page, "/?previewAds=1");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".utility-date time")).toHaveText(/\d{2}:\d{2} МСК/);
    expect(await page.evaluate(() => document.fonts.check('16px "Golos Text Variable"') && document.fonts.check('16px "Literata Variable"'))).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const heroHeadline = page.locator(".lead-carousel-title .nk-headline-heading");
    await expect(heroHeadline).toHaveCSS("font-size", width <= 760 ? "24px" : "32px");
    await expect(heroHeadline).toHaveCSS("line-height", width <= 760 ? "30px" : "38px");
    await expect(page.locator(".lead-carousel-lead")).toHaveCSS("font-family", /Literata/);
    await expect(page.locator(".lead-carousel-lead")).toHaveCSS("font-size", "16px");
    if (width > 760) {
      await expect(page.locator(".desktop-nav a").first()).toHaveCSS("font-size", "14px");
      const controlGeometry = await page.evaluate(() => {
        const input = document.querySelector(".masthead-actions .search-form > div")?.getBoundingClientRect();
        const find = document.querySelector(".masthead-actions .search-form button")?.getBoundingClientRect();
        const subscription = document.querySelector(".masthead-actions > a")?.getBoundingClientRect();
        return input && find && subscription ? {
          heights: [input.height, find.height, subscription.height],
          tops: [input.top, find.top, subscription.top],
          gaps: [find.left - input.right, subscription.left - find.right],
        } : null;
      });
      expect(controlGeometry?.heights, `masthead heights at ${width}px`).toEqual([40, 40, 40]);
      expect(controlGeometry?.tops, `masthead alignment at ${width}px`).toEqual([controlGeometry?.tops[0], controlGeometry?.tops[0], controlGeometry?.tops[0]]);
      expect(controlGeometry?.gaps, `masthead gaps at ${width}px`).toEqual([8, 8]);
    }
    for (const selector of [".news-center > .editorial-card .card-lead", ".article-grid .card-lead", ".legal-card p", ".about-paragraph", ".issue-description", ".quotes-grid blockquote p"]) {
      await expect(page.locator(selector).first(), `${selector} must use the shared editorial text style at ${width}px`).toHaveCSS("font-family", /Literata/);
      await expect(page.locator(selector).first(), `${selector} size at ${width}px`).toHaveCSS("font-size", "16px");
      await expect(page.locator(selector).first(), `${selector} leading at ${width}px`).toHaveCSS("line-height", "24px");
    }
    const aboutHeadingGap = await page.evaluate(() => {
      const heading = document.querySelector(".about-copy .about-heading")?.getBoundingClientRect();
      const paragraph = document.querySelector(".about-copy .about-paragraph")?.getBoundingClientRect();
      return heading && paragraph ? paragraph.top - heading.bottom : null;
    });
    expect(aboutHeadingGap, `about heading to text spacing at ${width}px`).toBeGreaterThanOrEqual(12);
    await expect(page.locator(".demo-notice")).toContainText("Демонстрационный макет");
    const logoBox = await page.locator(".masthead .logo-link img").boundingBox();
    expect(logoBox?.height, `logo height at ${width}px`).toBeLessThanOrEqual(60);
    expect(logoBox?.x, `logo should align to container at ${width}px`).toBeCloseTo((width - Math.min(1248, width - (width <= 760 ? 28 : width <= 1050 ? 36 : 48))) / 2, 0);
    const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    if (width <= 420) {
      const coverTitle = await page.locator(".home-issue-cover strong").evaluate((element) => {
        const style = getComputedStyle(element);
        return { fontSize: style.fontSize, clientWidth: element.clientWidth, scrollWidth: element.scrollWidth };
      });
      expect(coverTitle.fontSize).toBe("15px");
      expect(coverTitle.scrollWidth).toBeLessThanOrEqual(coverTitle.clientWidth);
    }
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => { const loadedImage = element as HTMLImageElement; return loadedImage.complete && loadedImage.naturalWidth > 0; }), { timeout: 15_000 }).toBe(true);
    }
    const failedImages = await page.locator("img").evaluateAll((images) => images.filter((image) => { const loadedImage = image as HTMLImageElement; return !loadedImage.complete || loadedImage.naturalWidth === 0; }).map((image) => image.getAttribute("src")));
    expect(failedImages, `broken images at ${width}px`).toEqual([]);
    await page.screenshot({ path: `artifacts/screenshots/home-${width}.png`, fullPage: true, animations: "disabled" });
  }
  expect(errors).toEqual([]);
});

test("carousel controls and search navigation work", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoApp(page, "/");
  await expect(page.locator(".lead-carousel-title")).toHaveCSS("font-size", "32px");
  await expect(page.locator(".section-heading h2").first()).toHaveCSS("font-size", "24px");
  await expect(page.locator(".news-center > .editorial-card .card-title")).toHaveCSS("font-size", "18px");
  await expect(page.locator(".secondary-news-grid .card-title").first()).toHaveCSS("font-size", "16px");
  await expect(page.locator(".lead-carousel-title .nk-headline-heading")).toHaveCSS("line-height", "38px");
  await expect(page.locator(".lead-carousel-lead")).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".lead-carousel-lead")).toHaveCSS("font-size", "16px");
  await expect(page.locator(".card-lead").first()).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".card-lead").first()).toHaveCSS("font-size", "16px");
  const headerControlGeometry = await page.evaluate(() => {
    const input = document.querySelector(".masthead-actions .search-form > div")?.getBoundingClientRect();
    const find = document.querySelector(".masthead-actions .search-form button")?.getBoundingClientRect();
    const subscription = document.querySelector(".masthead-actions > a")?.getBoundingClientRect();
    if (!input || !find || !subscription) return null;
    return {
      inputHeight: input.height,
      findHeight: find.height,
      subscriptionHeight: subscription.height,
      inputTop: input.top,
      findTop: find.top,
      subscriptionTop: subscription.top,
      inputToFindGap: find.left - input.right,
      findToSubscriptionGap: subscription.left - find.right,
    };
  });
  expect(headerControlGeometry).not.toBeNull();
  expect(headerControlGeometry?.inputHeight).toBe(40);
  expect(headerControlGeometry?.findHeight).toBe(40);
  expect(headerControlGeometry?.subscriptionHeight).toBe(40);
  expect(headerControlGeometry?.inputTop).toBe(headerControlGeometry?.findTop);
  expect(headerControlGeometry?.findTop).toBe(headerControlGeometry?.subscriptionTop);
  expect(headerControlGeometry?.inputToFindGap).toBe(8);
  expect(headerControlGeometry?.findToSubscriptionGap).toBe(8);
  const initialHeading = await page.locator(".lead-carousel-title").innerText();
  await page.getByRole("button", { name: "Следующий материал" }).click();
  await expect(page.locator(".lead-carousel-title")).not.toHaveText(initialHeading);
  const search = page.getByRole("searchbox", { name: "Поиск по материалам" });
  await search.fill("диагностика");
  await page.getByRole("button", { name: "Найти" }).click();
  await expect(page).toHaveURL(/\/search\/?\?q=/);
  expect(new URL(page.url()).searchParams.get("q")).toBe("диагностика");
  await expect(page.getByText("Современная диагностика", { exact: false }).first()).toBeVisible();
});

test("mobile drawer and local contact scenario work without sending data", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoApp(page, "/");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await expect(page.getByRole("navigation", { name: "Мобильная навигация" })).toBeVisible();
  await page.getByRole("navigation", { name: "Мобильная навигация" }).getByRole("link", { name: "Архив новостей" }).click();
  await expect(page).toHaveURL(/\/news\/?$/);
  await gotoApp(page, "/");
  await page.getByRole("button", { name: "Открыть поиск" }).click();
  await page.getByRole("searchbox", { name: "Поиск по материалам" }).fill("литература");
  await page.getByRole("button", { name: "Найти" }).click();
  await expect(page).toHaveURL(/\/search\/?\?q=/);
  await expect(page.getByRole("heading", { name: "Результаты поиска" })).toBeVisible();
  await gotoApp(page, "/contacts");
  await page.getByLabel("Ваше имя").fill("Демо читатель");
  await page.getByLabel("Электронная почта").fill("reader@example.test");
  await page.getByLabel("Текст обращения").fill("Демонстрационное сообщение для проверки формы.");
  await page.getByRole("button", { name: "Проверить демонстрационную форму" }).click();
  await expect(page.getByRole("status")).toContainText("не отправлено");
});

test("section routes and subscription access states are honest mock pages", async ({ page, request }) => {
  const routes = ["/news", "/articles", "/topics", "/topics/организация-помощи", "/topics?tag=лаборатория", "/news?category=наука-и-практика", "/news?tag=образование", "/pravoteka", "/technologies", "/subscription", "/newspaper", "/newspaper/archive", "/newspaper/issues/47-2026", "/newspaper/issues/12-2023", "/newspaper/issues/demo-issue", "/newspaper/issues/demo-issue/read?viewer=none", "/newspaper/issues/demo-issue/read?viewer=subscription", "/newspaper/issues/demo-issue/read?viewer=owned", "/account", "/authors", "/contests", "/contacts", "/clinical-guidelines", "/multimedia", "/information-page-example", "/legal/privacy", "/legal/terms", "/sitemap"];
  for (const route of routes) {
    const response = await getApp(request, route);
    expect(response.status(), route).toBe(200);
  }
  expect((await getApp(request, "/route-that-does-not-exist")).status()).toBe(404);
  await gotoApp(page, "/newspaper/issues/demo-issue/read?viewer=subscription");
  await expect(page.getByText("Демо-доступ включён", { exact: false })).toBeVisible();
  await expect(page.getByText("Сам PDF не приложен.")).toBeVisible();
  await gotoApp(page, "/newspaper/issues/demo-issue/read?viewer=none");
  await expect(page.getByRole("link", { name: "О подписке" })).toBeVisible();
  for (const route of ["/subscription", "/newspaper", "/contests", "/clinical-guidelines", "/multimedia", "/information-page-example", "/legal/privacy", "/legal/terms"]) {
    await gotoApp(page, route);
    await expect(page.locator(".information-section").first(), route).toBeVisible();
    await expect(page.locator(".information-section").count(), route).resolves.toBeGreaterThanOrEqual(2);
  }
});

test("directions index, category filters and tags navigate to matching materials", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.setViewportSize({ width: 1280, height: 900 });
  await gotoApp(page, "/topics");
  await expect(page.getByRole("heading", { level: 1, name: "Направления" })).toBeVisible();
  await expect(page.locator(".topic-card")).toHaveCount(6);
  await expect(page.getByRole("link", { name: "Все новости" })).toHaveAttribute("href", appPath("/news"));
  await page.screenshot({ path: "artifacts/screenshots/topics-1280.png", fullPage: true, animations: "disabled" });
  await page.getByRole("link", { name: /Организация помощи/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Организация помощи" })).toBeVisible();
  await expect(page.locator(".route-publication-list .editorial-card").first()).toBeVisible();
  await gotoApp(page, "/news?category=наука-и-практика");
  await expect(page.locator(".topic-filter a[aria-current='page']")).toHaveText("Наука и практика");
  await expect(page.locator(".route-publication-list .editorial-card").first()).toBeVisible();
  await gotoApp(page, "/topics?tag=лаборатория");
  await expect(page.locator(".active-filter")).toContainText("лаборатория");
  await expect(page.locator(".route-publication-list .editorial-card").first()).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoApp(page, "/topics");
  await page.screenshot({ path: "artifacts/screenshots/topics-390.png", fullPage: true, animations: "disabled" });
});

test("issue archive shows verified issues, filters by year and opens issuer sources", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoApp(page, "/newspaper/archive");
  await expect(page.getByRole("heading", { level: 1, name: "Архив номеров" })).toBeVisible();
  await expect(page.locator(".issue-archive-card")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "О подписке" })).toBeVisible();
  await page.screenshot({ path: "artifacts/screenshots/archive-1440.png", fullPage: true, animations: "disabled" });
  await page.getByLabel("Год выпуска").selectOption("2023");
  await expect(page.locator(".issue-archive-card")).toHaveCount(2);
  await page.getByRole("link", { name: /№ 12 \(8081\)/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "№ 12 (8081) · 2023" })).toBeVisible();
  await expect(page.getByRole("link", { name: "PDF на mgzt.ru" })).toHaveAttribute("href", "https://mgzt.ru/sites/default/files/nomer%2012.pdf");
  await expect(page.getByRole("link", { name: "Подписка и доступ" })).toHaveAttribute("href", appPath("/subscription"));
  await page.screenshot({ path: "artifacts/screenshots/archive-issue-1440.png", fullPage: true, animations: "disabled" });
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoApp(page, "/newspaper/archive");
  await page.screenshot({ path: "artifacts/screenshots/archive-390.png", fullPage: true, animations: "disabled" });
});

test("detailed article gallery, video state, table and typography are usable", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoApp(page, "/articles/research-methods-overview");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("font-size", "16px");
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("line-height", "24px");
  await expect(page.locator(".article-dek")).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".article-dek")).toHaveCSS("font-size", "16px");
  await expect(page.locator(".article-quote p")).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".article-quote p")).toHaveCSS("font-size", "16px");
  await expect(page.locator(".article-title .nk-headline-heading")).toHaveCSS("font-size", "36px");
  await expect(page.locator(".article-table")).toBeVisible();
  await expect(page.locator(".article-audio")).toBeVisible();
  const video = page.locator(".article-video video");
  await expect(video).toHaveAttribute("controls", "");
  const videoSource = await video.locator("source").getAttribute("src");
  expect(videoSource).toBe(appPath("/assets/media/editorial-demo.mp4"));
  expect((await getApp(page.request, videoSource!)).status()).toBe(200);
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((element) => (element as HTMLVideoElement).duration), { timeout: 10_000 }).toBeGreaterThan(0);
  await video.evaluate(async (element) => { const player = element as HTMLVideoElement; player.muted = true; await player.play(); });
  await expect.poll(() => video.evaluate((element) => !(element as HTMLVideoElement).paused)).toBe(true);
  await video.evaluate((element) => (element as HTMLVideoElement).pause());
  const articleAxe = await new AxeBuilder({ page }).analyze();
  expect(articleAxe.violations.filter((violation) => violation.impact === "critical" || violation.impact === "serious")).toEqual([]);
  await page.getByRole("button", { name: /Открыть фото 1/ }).click();
  await expect(page.locator(".gallery-lightbox")).toBeVisible();
  await page.locator(".gallery-lightbox").getByRole("button", { name: "Следующее фото" }).click();
  await expect(page.locator(".lightbox-toolbar span")).toHaveText("2 / 3");
  await page.locator(".gallery-lightbox").getByRole("button", { name: "Закрыть" }).click();
  await expect(page.locator(".gallery-lightbox")).not.toBeVisible();
  await page.screenshot({ path: "artifacts/screenshots/article-1440.png", fullPage: true, animations: "disabled" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.locator(".article-title .nk-headline-heading")).toHaveCSS("font-size", "32px");
  const mobileCell = await page.locator(".article-table td").first().boundingBox();
  expect((mobileCell?.x ?? 0) + (mobileCell?.width ?? 0)).toBeLessThanOrEqual(390);
  const mobileTableCaption = await page.locator(".article-table caption").boundingBox();
  expect(mobileTableCaption?.width).toBeGreaterThan(300);
  await page.screenshot({ path: "artifacts/screenshots/article-390.png", fullPage: true, animations: "disabled" });
  await gotoApp(page, "/articles/continuing-education");
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("font-size", "16px");
  await expect(page.locator(".article-paragraph").first()).toHaveCSS("line-height", "24px");
  await gotoApp(page, "/pravoteka/document-card-demo");
  await expect(page.locator(".editorial-copy")).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".editorial-copy")).toHaveCSS("font-size", "16px");
  await expect(page.locator(".editorial-copy")).toHaveCSS("line-height", "24px");
  await gotoApp(page, "/legal/privacy");
  await expect(page.locator(".information-section p").first()).toHaveCSS("font-family", /Literata/);
  await expect(page.locator(".information-section p").first()).toHaveCSS("font-size", "16px");
  await expect(page.locator(".information-section p").first()).toHaveCSS("line-height", "24px");
});

test("account routes open from the header and local forms validate", async ({ page }) => {
  await gotoApp(page, "/");
  await page.getByRole("link", { name: "Войти в аккаунт" }).click();
  await expect(page).toHaveURL(/\/account\/?$/);
  await expect(page.getByRole("heading", { name: "Вход в аккаунт" })).toBeVisible();
  await page.getByLabel("Электронная почта").fill("reader@example.test");
  await page.getByLabel("Пароль", { exact: true }).fill("demo-pass-123");
  await page.getByRole("button", { name: "Проверить вход" }).click();
  await expect(page.getByRole("status")).toContainText("не подключена");
  await page.getByRole("button", { name: "Регистрация" }).click();
  await page.getByLabel("Имя").fill("Демо читатель");
  await page.getByLabel("Электронная почта").fill("reader@example.test");
  await page.getByLabel("Пароль", { exact: true }).fill("demo-pass-123");
  await page.getByLabel("Повторите пароль").fill("different-pass");
  await page.getByLabel(/ознакомился/).check();
  await page.getByLabel(/принимаю/).check();
  await page.getByRole("button", { name: "Проверить регистрацию" }).click();
  await expect(page.getByRole("status")).toContainText("Пароли не совпадают");
  await page.getByLabel("Повторите пароль").fill("demo-pass-123");
  await page.getByRole("button", { name: "Проверить регистрацию" }).click();
  await expect(page.getByRole("status")).toContainText("Аккаунт не создан");
  await page.getByRole("button", { name: "Забыли пароль?" }).click();
  await page.getByLabel("Электронная почта").fill("reader@example.test");
  await page.getByRole("button", { name: "Проверить форму восстановления" }).click();
  await expect(page.getByRole("status")).toContainText("Письмо не отправлено");
});

test("search filters and highlights results, Pravoteka lists working document pages", async ({ page }) => {
  await gotoApp(page, "/search?q=литература");
  await expect(page.locator("mark").first()).toContainText(/литература/i);
  await page.locator(".search-filters").getByLabel("Раздел").selectOption("Статьи");
  await page.locator(".search-filters").getByLabel("Автор").selectOption("Редакция");
  await expect(page.locator(".search-result").first()).toBeVisible();
  await page.locator(".search-filters").getByLabel("С даты").fill("2026-12-01");
  await expect(page.locator(".search-result").first()).toBeVisible();
  await page.getByRole("button", { name: "Сбросить фильтры" }).click();
  await gotoApp(page, "/pravoteka");
  await expect(page.locator(".document-card")).toHaveCount(4);
  await page.getByRole("link", { name: "Открыть карточку" }).first().click();
  await expect(page).toHaveURL(/\/pravoteka\//);
  await expect(page.locator(".document-detail-section")).toBeVisible();
});

test("all article routes use long-form content and the example page covers content variations", async ({ page }) => {
  const slugs = ["continuing-education", "research-methods-overview", "professional-reading-room", "laboratory-communication", "professional-literature", "conference-notes"];
  for (const slug of slugs) {
    await gotoApp(page, `/articles/${slug}`);
    await expect(page.locator(".long-read-content .article-paragraph").count(), slug).resolves.toBeGreaterThanOrEqual(14);
    const textLength = await page.locator(".long-read-content").innerText().then((text) => text.length);
    expect(textLength, slug).toBeGreaterThan(3500);
  }
  await gotoApp(page, "/information-page-example");
  await expect(page.getByRole("heading", { level: 1, name: "Пример информационной страницы" })).toBeVisible();
  await expect(page.locator(".information-section h2").count()).resolves.toBeGreaterThanOrEqual(4);
  await expect(page.locator(".information-section h3").count()).resolves.toBeGreaterThanOrEqual(2);
  await expect(page.locator(".information-section h4")).toBeVisible();
  await expect(page.locator(".article-gallery")).toBeVisible();
  await expect(page.locator(".article-audio")).toBeVisible();
  await expect(page.locator(".article-video video")).toHaveAttribute("controls", "");
  await expect(page.locator(".article-quote")).toBeVisible();
  await expect(page.locator(".article-stats")).toBeVisible();
  await expect(page.locator(".article-table")).toBeVisible();
  await expect(page.locator(".article-summary")).toBeVisible();
  await expect(page.locator(".article-inline-image")).toBeVisible();
  await expect(page.locator(".article-steps li")).toHaveCount(3);
  await expect(page.locator(".article-faq details")).toHaveCount(3);
  await expect(page.locator(".article-link-list a")).toHaveCount(3);
  await expect(page.locator(".information-toc a").first()).toHaveAttribute("href", /^#information-section-/);
  await page.screenshot({ path: "artifacts/screenshots/information-example-1440.png", fullPage: true, animations: "disabled" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 390);
  await page.screenshot({ path: "artifacts/screenshots/information-example-390.png", fullPage: true, animations: "disabled" });
});

test("homepage card variation sampler opens all nine editorial layouts", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoApp(page, "/");
  const sampler = page.locator(".card-variation-lab");
  await expect(sampler).toBeVisible();
  await expect(sampler.locator(".card-variant-row")).toHaveCount(1);
  await expect(sampler.locator(".variant-card-image")).toHaveCount(4);
  await sampler.getByText("Развернуть все 9 вариантов").click();
  await expect(sampler.locator(".card-variant-row")).toHaveCount(9);
  await expect(sampler.locator(".card-variant-grid--two-up .variant-card")).toHaveCount(2);
  await expect(sampler.locator(".card-variant-grid--four-up .variant-card")).toHaveCount(4);
  await expect(sampler.locator(".card-variant-grid--five-up .variant-card")).toHaveCount(5);
  await expect(sampler.locator(".card-variant-grid--overlay-pair .variant-card--overlay")).toHaveCount(2);
  const overlay = sampler.locator(".card-variant-grid--overlay-pair .variant-card--overlay").first();
  await expect(overlay.locator(".variant-card-copy h4 a")).toBeVisible();
  expect(await overlay.locator(".variant-card-image").evaluate((element) => getComputedStyle(element, "::after").backgroundImage)).toContain("linear-gradient");
  await sampler.screenshot({ path: "artifacts/screenshots/home-variations-1440.png", animations: "disabled" });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const mobileSampler = page.locator(".card-variation-lab");
  await mobileSampler.getByText("Развернуть все 9 вариантов").click();
  await expect(mobileSampler.locator(".card-variant-row")).toHaveCount(9);
  const mobileDimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(mobileDimensions.document).toBeLessThanOrEqual(mobileDimensions.viewport);
  await mobileSampler.locator(".card-variant-row").nth(5).screenshot({ path: "artifacts/screenshots/home-variation-overlay-390.png", animations: "disabled" });
  await mobileSampler.locator(".card-variant-row").nth(0).locator(".variant-card-copy h4 a").first().click();
  await expect(page).toHaveURL(/\/(news|articles|technologies)\//);
});

test("newspaper and subscription pages offer detailed navigation and editorial guidance", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoApp(page, "/newspaper");
  await expect(page.getByRole("heading", { level: 1, name: "О газете" })).toBeVisible();
  await expect(page.locator(".information-section")).toHaveCount(5);
  await expect(page.locator(".article-summary")).toBeVisible();
  await expect(page.locator(".article-steps li")).toHaveCount(3);
  await expect(page.locator(".article-link-list a")).toHaveCount(4);
  await page.screenshot({ path: "artifacts/screenshots/about-newspaper-1440.png", fullPage: true, animations: "disabled" });
  await page.locator(".information-toc").getByRole("link", { name: "Редакционные разделы" }).click();
  await expect(page).toHaveURL(/#information-section-2$/);
  await gotoApp(page, "/subscription");
  await expect(page.getByRole("heading", { level: 1, name: "Подписка" })).toBeVisible();
  await expect(page.locator(".information-section")).toHaveCount(7);
  await expect(page.locator(".article-faq details")).toHaveCount(4);
  await page.locator(".article-faq summary").first().click();
  await expect(page.locator(".article-faq details").first()).toHaveAttribute("open", "");
  await expect(page.locator(".article-table")).toBeVisible();
  await page.screenshot({ path: "artifacts/screenshots/subscription-1440.png", fullPage: true, animations: "disabled" });
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoApp(page, "/newspaper");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({ path: "artifacts/screenshots/about-newspaper-390.png", fullPage: true, animations: "disabled" });
  await gotoApp(page, "/subscription");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({ path: "artifacts/screenshots/subscription-390.png", fullPage: true, animations: "disabled" });
});

test("homepage links resolve and axe finds no serious accessibility issues", async ({ page, request }) => {
  await gotoApp(page, "/");
  await expect(page.locator(".footer-bottom > span")).toHaveText(/© \d{4}/);
  const hrefs = await page.locator("a[href^='/']").evaluateAll((anchors) => Array.from(new Set(anchors.map((anchor) => anchor.getAttribute("href")).filter((href): href is string => Boolean(href)).map((href) => href.split("#")[0]))));
  for (const href of hrefs) {
    if (!href) continue;
    const response = await getApp(request, href);
    expect(response.status(), href).toBeLessThan(400);
  }
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) => violation.impact === "critical" || violation.impact === "serious");
  expect(serious, JSON.stringify(serious.map(({ id, description, nodes }) => ({ id, description, count: nodes.length })), null, 2)).toEqual([]);
});

test("editorial routes fit phone, tablet and laptop viewports", async ({ page }) => {
  test.setTimeout(120_000);
  const widths = [390, 768, 1280];
  const routes = ["/", "/news", "/news?category=наука-и-практика", "/articles", "/articles/continuing-education", "/topics", "/topics/организация-помощи", "/newspaper", "/newspaper/archive", "/newspaper/issues/12-2023", "/subscription", "/information-page-example", "/contacts", "/legal/privacy", "/multimedia"];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 960 });
    for (const route of routes) {
      await gotoApp(page, route);
      await expect(page.getByRole("heading", { level: 1 }).first(), `${route} at ${width}px`).toBeVisible();
      const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
      expect(dimensions.document, `${route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});

test("homepage is statically prerendered with critical NewsKit styles and hero content", async ({ request }) => {
  const response = await getApp(request, "/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("Как меняется работа врача в цифровой клинике");
  expect(html).toContain("data-emotion=");
  expect(html).toMatch(/fetchPriority="high"/i);
  expect(html).toContain('name="robots" content="noindex, nofollow"');
  expect(html).toContain("footer-bottom");
});

test("ordinary publication routes are statically prerendered with complete content", async ({ request }) => {
  const response = await getApp(request, "/articles/continuing-education");
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain("Непрерывное образование");
});

test("demo ad placements follow preview and viewport configuration", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await gotoApp(page, "/");
  await expect(page.locator(".ad-slot")).toHaveCount(0);
  await gotoApp(page, "/?previewAds=1");
  await expect(page.locator(".ad-slot")).toBeVisible();
  await expect(page.locator(".ad-ear")).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".ad-ear")).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".ad-slot")).toBeVisible();
  await expect(page.locator(".ad-ear")).toBeHidden();
});
