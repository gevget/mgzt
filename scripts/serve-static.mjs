import { createReadStream, promises as fs } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve(process.env.STATIC_EXPORT_DIR ?? "out");
const basePath = (process.env.E2E_BASE_PATH ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const args = process.argv.slice(2);
const portIndex = args.indexOf("--port");
const port = Number(portIndex >= 0 ? args[portIndex + 1] : process.env.PORT ?? 3100);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".vtt": "text/vtt; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

async function findExportFile(pathname) {
  let urlPath = decodeURIComponent(pathname);
  if (basePath) {
    if (urlPath === basePath) urlPath = "/";
    else if (urlPath.startsWith(`${basePath}/`)) urlPath = urlPath.slice(basePath.length);
    else return null;
  }

  const relativePath = urlPath.replace(/^\/+/, "");
  const baseFile = resolve(root, relativePath);
  if (baseFile !== root && !baseFile.startsWith(`${root}${sep}`)) return null;

  const candidates = [baseFile];
  if (extname(baseFile) === "") candidates.push(resolve(baseFile, "index.html"), `${baseFile}.html`);
  for (const candidate of candidates) {
    try {
      const stat = await fs.stat(candidate);
      if (stat.isFile()) return { path: candidate, stat };
    } catch { /* try the next static-export form */ }
  }
  return null;
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let url;
  try { url = new URL(request.url ?? "/", "http://localhost"); }
  catch { response.writeHead(400).end(); return; }

  let file = await findExportFile(url.pathname);
  let status = 200;
  if (!file) {
    try {
      const missingPage = resolve(root, "404.html");
      file = { path: missingPage, stat: await fs.stat(missingPage) };
    } catch {
      response.writeHead(404).end("Not found");
      return;
    }
    status = 404;
  }

  const extension = extname(file.path).toLowerCase();
  const headers = {
    "Accept-Ranges": "bytes",
    "Content-Length": file.stat.size,
    "Content-Type": contentTypes[extension] ?? "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  };
  const range = request.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
  if (range && status === 200) {
    const start = range[1] ? Number(range[1]) : 0;
    const end = range[2] ? Math.min(Number(range[2]), file.stat.size - 1) : file.stat.size - 1;
    if (start > end || start >= file.stat.size) {
      response.writeHead(416, { "Content-Range": `bytes */${file.stat.size}` }).end();
      return;
    }
    headers["Content-Length"] = end - start + 1;
    headers["Content-Range"] = `bytes ${start}-${end}/${file.stat.size}`;
    response.writeHead(206, headers);
    if (request.method === "HEAD") response.end();
    else createReadStream(file.path, { start, end }).pipe(response);
    return;
  }

  response.writeHead(status, headers);
  if (request.method === "HEAD") response.end();
  else createReadStream(file.path).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Static export: http://127.0.0.1:${port}${basePath}/`);
});
