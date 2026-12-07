import type { APIRequestContext, Page } from "@playwright/test";

const basePath = (process.env.E2E_BASE_PATH ?? "").replace(/\/+$/, "");

export function appPath(path: string): string {
  if (!basePath || /^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`)) return normalizedPath;
  return `${basePath}${normalizedPath}`;
}

export function gotoApp(page: Page, path: string) {
  return page.goto(appPath(path));
}

export function getApp(request: APIRequestContext, path: string) {
  return request.get(appPath(path));
}
