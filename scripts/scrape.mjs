import fs from "node:fs/promises";
import https from "node:https";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const URLS_FILE = path.join(ROOT, "data", "urls.txt");
const OUT_FILE = path.join(ROOT, "data", "crawl.json");
const CACHE_DIR = path.join(ROOT, "data", "html-cache");
const CONCURRENCY = 8;
const TIMEOUT_MS = 30000;

function cacheKey(url) {
  return Buffer.from(url).toString("base64url").slice(0, 120) + ".html";
}

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  laquo: "«", raquo: "»", zwnj: "\u200c", hellip: "…",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
};

function decodeEntities(input) {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

function clean(input) {
  return decodeEntities(
    input
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

function textLines(html) {
  const lines = clean(html)
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 1);
  return [...new Set(lines)];
}

function uniqBy(items, key) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const k = key(item);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

function parsePage(url, html) {
  const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  const title = clean(titleTag).split(/[|–-]\s/)[0].trim();
  const description =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1] ??
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1] ??
    "";

  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");

  const headings = [];
  for (const m of body.matchAll(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const text = clean(m[2]);
    if (text) headings.push({ level: Number(m[1]), text });
  }

  const paragraphs = [];
  for (const m of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = clean(m[1]);
    if (text.length > 25) paragraphs.push(text);
  }

  const buttons = [];
  for (const m of body.matchAll(/<a[^>]*class="[^"]*elementor-button[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const label = clean(m[1]);
    const href = m[0].match(/href=["']([^"']*)["']/i)?.[1] ?? "";
    if (label) buttons.push({ label, href });
  }

  const images = [];
  for (const m of body.matchAll(/<img[^>]+>/gi)) {
    const tag = m[0];
    const src = tag.match(/(?:data-src|src)=["']([^"']+)["']/i)?.[1] ?? "";
    const alt = clean(tag.match(/alt=["']([^"']*)["']/i)?.[1] ?? "");
    if (/\.(jpe?g|png|webp|gif|svg)/i.test(src) && !/logo|icon|placeholder/i.test(src)) {
      images.push({ src, alt });
    }
  }

  const links = [];
  for (const m of body.matchAll(/<a[^>]+href=["'](https?:\/\/paarlift\.com[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const label = clean(m[2]);
    if (label) links.push({ label, href: m[1] });
  }

  const prices = [...body.matchAll(/<span[^>]*class="[^"]*woocommerce-Price-amount[^"]*"[^>]*>([\s\S]*?)<\/span>/gi)]
    .map((m) => clean(m[1]))
    .filter(Boolean);

  const urlObj = new URL(url);
  const decodedPath = decodeURIComponent(urlObj.pathname);
  const segments = decodedPath.split("/").filter(Boolean);
  let type = "page";
  if (decodedPath === "/") type = "home";
  else if (segments[0] === "product") type = "product";
  else if (segments[0] === "product-category") type = "product-category";
  else if (segments[0] === "blog") type = "post";
  else if (segments[0] === "agencies") type = "agency";
  else if (segments[0] === "gallery") type = "gallery";
  else if (segments[0] === "download") type = "download";
  else if (segments[0] === "category") type = "category";

  return {
    url,
    path: decodedPath,
    slug: segments.at(-1) ?? "home",
    type,
    title,
    description: decodeEntities(description),
    headings,
    paragraphs: [...new Set(paragraphs)],
    text: textLines(body).join("\n"),
    buttons: uniqBy(buttons, (b) => b.label),
    images: uniqBy(images, (i) => i.src).slice(0, 12),
    links: uniqBy(links, (l) => `${l.href}|${l.label}`).slice(0, 60),
    prices,
  };
}

async function fetchPage(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        rejectUnauthorized: false,
        timeout: TIMEOUT_MS,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36",
          "Accept-Language": "fa-IR,fa;q=0.9,en;q=0.5",
          "Accept-Encoding": "identity",
        },
      },
      (res) => {
        const code = res.statusCode ?? 0;
        if ([301, 302, 307, 308].includes(code) && res.headers.location && redirects < 5) {
          res.resume();
          resolve(fetchPage(new URL(res.headers.location, url).toString(), redirects + 1));
          return;
        }
        if (code !== 200) {
          res.resume();
          reject(new Error(`HTTP ${code}`));
          return;
        }
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => resolve(data));
      },
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

async function main() {
  const urls = (await fs.readFile(URLS_FILE, "utf8"))
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  console.log(`Crawling ${urls.length} pages with concurrency ${CONCURRENCY}...`);
  await fs.mkdir(CACHE_DIR, { recursive: true });

  const results = [];
  const failures = [];
  let cursor = 0;
  let done = 0;

  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      try {
        const cacheFile = path.join(CACHE_DIR, cacheKey(url));
        let html;
        try {
          html = await fs.readFile(cacheFile, "utf8");
        } catch {
          let attempt = 0;
          for (;;) {
            try {
              html = await fetchPage(url);
              break;
            } catch (error) {
              if (++attempt >= 3) throw error;
              await new Promise((r) => setTimeout(r, 800 * attempt));
            }
          }
          await fs.writeFile(cacheFile, html, "utf8");
        }
        results.push(parsePage(url, html));
      } catch (error) {
        failures.push({ url, error: String(error?.message ?? error) });
      }
      done += 1;
      if (done % 20 === 0) {
        console.log(`  ${done}/${urls.length}`);
        const partial = [...results].sort((a, b) => a.url.localeCompare(b.url));
        await fs.writeFile(
          OUT_FILE,
          JSON.stringify({ crawledAt: new Date().toISOString(), partial: true, pages: partial, failures }, null, 2),
        );
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  results.sort((a, b) => a.url.localeCompare(b.url));
  await fs.writeFile(OUT_FILE, JSON.stringify({ crawledAt: new Date().toISOString(), pages: results, failures }, null, 2));
  console.log(`Saved ${results.length} pages, ${failures.length} failures -> ${OUT_FILE}`);
  if (failures.length) {
    for (const f of failures.slice(0, 10)) console.log(`  FAIL ${f.url} :: ${f.error}`);
  }
}

await main();