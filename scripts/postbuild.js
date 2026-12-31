// GitHub Pages only answers 200 for files that exist, so every route gets its own
// index.html with its own title, description and canonical link. Also writes 404.html
// and sitemap.xml. Runs after `npm run build`.
const fs = require("fs");
const path = require("path");

const SITE = "https://aryanneopane.com";
const build = path.join(__dirname, "..", "build");
const shell = fs.readFileSync(path.join(build, "index.html"), "utf8");
const posts = JSON.parse(fs.readFileSync(path.join(build, "posts", "index.json"), "utf8"));
const TITLES = require("../src/titles.json");
const FOCUS = require("../src/data/focus.json");

const pages = [
  { route: "/projects", description: "Shipped products, hackathon builds and open-source work by Aryan Neopane, with code and live demos." },
  { route: "/about", description: "Aryan Neopane: B.S. Computer Science, MLflow and Transformers contributor, founder of Keeps Running. Open to software, data and AI roles in Denver or remote." },
  { route: "/blog", description: "Notes from building and running my own systems." },
  { route: "/freelance", description: "Open for freelance work: automations, internal tools and websites at fixed prices from $300, or $65 an hour. Aryan Neopane, Denver metro." },
  { route: "/contact", description: "Email, GitHub and LinkedIn for Aryan Neopane, software engineer in Denver, CO." },
].map((p) => ({ ...p, title: TITLES[p.route] }));
posts.forEach((p) => pages.push({ route: `/blog/${p.slug}`, title: `${p.title} — Aryan Neopane`, description: p.summary }));
// Job-focused pages: shared by link only, so noindex and left out of the sitemap.
Object.entries(FOCUS).forEach(([id, f]) =>
  pages.push({ route: `/${id}`, title: f.title, description: f.description, image: f.og, noindex: true }));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function swap(html, re, value) {
  if (!re.test(html)) throw new Error(`postbuild: ${re} not found in build/index.html`);
  return html.replace(re, (_, a, b) => a + value + b);
}

pages.forEach(({ route, title, description, image, noindex }) => {
  const url = `${SITE}${route}/`;
  let html = shell;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, esc(title));
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, esc(description));
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, esc(title));
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, esc(description));
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  if (image) html = swap(html, /(<meta property="og:image" content=")[^"]*(")/, `${SITE}${image}`);
  if (noindex) html = swap(html, /()(<\/head>)/, '<meta name="robots" content="noindex"/>');
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
});

// The page's old address.
fs.mkdirSync(path.join(build, "hire"), { recursive: true });
fs.writeFileSync(path.join(build, "hire", "index.html"),
  `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE}/freelance/"><meta http-equiv="refresh" content="0; url=/freelance/"><a href="/freelance/">Freelance work is here now</a>\n`);

fs.writeFileSync(path.join(build, "404.html"), swap(shell, /(<link rel="canonical" href=")[^"]*(")/, `${SITE}/`));
const urls = [`${SITE}/`, ...pages.filter((p) => !p.noindex).map((p) => `${SITE}${p.route}/`)];
fs.writeFileSync(path.join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`postbuild: ${pages.length} route pages (${pages.filter((p) => p.noindex).length} noindex), 404.html, sitemap.xml`);
