// Site checker: crawls every page and reports anything broken.
//
//   npm run build && npm run start      (in one terminal)
//   npm run check                       (in another)
//
// Or check the live site:  npm run check -- https://mamudou-portfolio.vercel.app
//
// It checks that:
//   - every page in the sitemap and every internal link loads (and isn't the "page not found" screen)
//   - every #section link points to an element that exists on the target page
//   - every image loads
//   - every page has a <title>, a description, one <h1> and a "main" landmark
//   - every page's top menu has the same links as the home page's
//   - external links respond (reported as warnings, since other sites can be slow or block bots)

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const skipExternal = process.argv.includes("--no-external");

const errors = [];
const warnings = [];
const pages = new Map(); // path -> html
const external = new Set();
const assets = new Set();

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

async function get(url, init) {
  const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (site-checker)" }, ...init });
  return res;
}

function attrs(html, tag, attr) {
  const re = new RegExp(`<${tag}\\b[^>]*?\\s${attr}="([^"]*)"`, "gi");
  return [...html.matchAll(re)].map((m) => decode(m[1]));
}

async function loadPage(path, from) {
  if (pages.has(path)) return pages.get(path);
  pages.set(path, null); // mark as in progress
  let res;
  try {
    res = await get(base + path);
  } catch (e) {
    errors.push(`${path}: could not load (${e.message})${from ? ` - linked from ${from}` : ""}`);
    return null;
  }
  const html = await res.text();
  if (!res.ok) {
    errors.push(`${path}: HTTP ${res.status}${from ? ` - linked from ${from}` : ""}`);
    return null;
  }
  // Unknown routes render the not-found page (marked noindex)
  if (/<meta name="robots" content="noindex"/.test(html) && /This page doesn/.test(html)) {
    errors.push(`${path}: shows the "page not found" screen${from ? ` - linked from ${from}` : ""}`);
    return null;
  }
  pages.set(path, html);
  return html;
}

function checkBasics(path, html) {
  const h1s = (html.match(/<h1\b/g) ?? []).length;
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${path}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${path}: missing meta description`);
  if (h1s !== 1) errors.push(`${path}: has ${h1s} <h1> headings (should be exactly 1)`);
  if (!/<main\b/.test(html)) errors.push(`${path}: missing <main>`);
  for (const img of [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])) {
    if (!/\salt="/.test(img)) errors.push(`${path}: image without alt text: ${img.slice(0, 80)}…`);
  }
}

// The main menu (header) must offer the same links on every page
let homeMenu = null;
function menuLinks(html) {
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? "";
  return new Set(attrs(header, "a", "href"));
}
function checkMenu(path, html) {
  const links = menuLinks(html);
  if (path === "/") {
    homeMenu = links;
    return;
  }
  if (!homeMenu) return;
  for (const href of homeMenu) if (!links.has(href)) errors.push(`${path}: top menu is missing the link ${href} (present on the home page)`);
}

async function crawl() {
  // Start from the sitemap plus the home page
  const sitemap = await (await get(`${base}/sitemap.xml`)).text();
  const start = new Set(["/"]);
  for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) start.add(new URL(loc).pathname);

  const queue = [...start].map((p) => [p, null]);
  const hashLinks = []; // [fromPath, toPath, id]

  while (queue.length) {
    const [path, from] = queue.shift();
    if (pages.has(path)) continue;
    const html = await loadPage(path, from);
    if (!html) continue;
    checkBasics(path, html);
    checkMenu(path, html);

    for (const href of attrs(html, "a", "href")) {
      if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      if (/^https?:\/\//.test(href)) {
        if (!href.startsWith(base)) external.add(href);
        continue;
      }
      const url = new URL(href, base + path);
      const target = url.pathname;
      if (url.hash) hashLinks.push([path, target, decodeURIComponent(url.hash.slice(1))]);
      if (!pages.has(target)) queue.push([target, path]);
    }
    for (const src of [...attrs(html, "img", "src"), ...attrs(html, "link", "href").filter((h) => /\.(png|jpe?g|svg|ico|webp)(\?|$)/.test(h))]) {
      if (src.startsWith("data:")) continue;
      assets.add(new URL(src, base + path).href);
    }
  }

  // #section links must point at a real element
  for (const [from, to, id] of hashLinks) {
    const html = pages.get(to);
    if (!html || !id) continue;
    if (!new RegExp(`\\sid="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`).test(html)) {
      errors.push(`${from}: link to ${to}#${id}, but there is no element with id="${id}" on ${to}`);
    }
  }

  // Images and icons
  await Promise.all(
    [...assets].map(async (url) => {
      try {
        const res = await get(url);
        if (!res.ok) errors.push(`Image ${url.replace(base, "")}: HTTP ${res.status}`);
      } catch (e) {
        errors.push(`Image ${url}: ${e.message}`);
      }
    }),
  );

  // External links (warnings only)
  if (!skipExternal) {
    const list = [...external];
    for (let i = 0; i < list.length; i += 8) {
      await Promise.all(
        list.slice(i, i + 8).map(async (url) => {
          try {
            const res = await get(url, { signal: AbortSignal.timeout(20000) });
            // Some sites answer bots with odd codes (LinkedIn uses 999), so only flag clear failures
            if ((res.status === 404 || res.status === 410 || res.status >= 500) && res.status !== 999) warnings.push(`External ${url}: HTTP ${res.status}`);
          } catch (e) {
            warnings.push(`External ${url}: ${e.name === "TimeoutError" ? "timed out" : e.message}`);
          }
        }),
      );
    }
  }
}

const started = Date.now();
await crawl();
const ok = [...pages.values()].filter(Boolean).length;

console.log(`\nChecked ${ok} pages, ${assets.size} images${skipExternal ? "" : ` and ${external.size} external links`} on ${base} in ${((Date.now() - started) / 1000).toFixed(1)}s\n`);
for (const w of warnings) console.log(`  warning  ${w}`);
for (const e of errors) console.log(`  ERROR    ${e}`);
if (!errors.length) console.log(`  All good: no broken pages, links, section jumps or images.${warnings.length ? ` (${warnings.length} external warnings above)` : ""}`);
console.log("");
process.exit(errors.length ? 1 : 0);
