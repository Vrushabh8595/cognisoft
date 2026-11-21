// Pre-render every route to static HTML (SEO/AEO/GEO friendly) after `vite build`.
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href);

const NOT_FOUND_HEAD = `<title>Page not found | CogniSoft LLC</title>
  <meta name="robots" content="noindex, follow" />
  <meta name="description" content="The page you're looking for doesn't exist. Explore CogniSoft's IT staffing, software development and digital marketing services." />
  <meta name="theme-color" content="#0878F5" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet" />`;

function write(url, head, file) {
  const html = template.replace("<!--app-head-->", head).replace("<!--app-html-->", render(url));
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("prerendered", url, "->", file);
}

for (const [url, r] of Object.entries(routes)) {
  write(url, r.head, url === "/" ? "index.html" : `${url.slice(1)}/index.html`);
}
write("/404-page-not-found", NOT_FOUND_HEAD, "404.html");
fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
