// A localhost-only preview for the exported site. Requires Node but no installed packages.
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { extname, resolve, sep } from "node:path";

const root = fileURLToPath(new URL("../out/", import.meta.url));
if (!existsSync(resolve(root, "index.html"))) {
  console.error("Run npm run build first to generate the out folder.");
  process.exit(1);
}
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
};
const server = createServer((request, response) => {
  try {
    let path = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    if (path.endsWith("/")) path += "index.html";
    const file = resolve(root, "." + path);
    if (!file.startsWith(resolve(root) + sep) || !statSync(file).isFile())
      throw new Error();
    response.setHeader(
      "Content-Type",
      mime[extname(file)] || "application/octet-stream",
    );
    createReadStream(file)
      .on("error", () => response.destroy())
      .pipe(response);
  } catch {
    response.writeHead(404).end("Page not found.");
  }
});
const port = Number(process.env.PORT || 3000);
server.listen(port, "127.0.0.1", () =>
  console.log("Preview at http://127.0.0.1:" + port),
);
