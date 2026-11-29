import fs from "node:fs/promises";
import path from "node:path";
import { parsePage } from "./parse-page.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const URLS_FILE = path.join(ROOT, "data", "urls.txt");
const OUT_FILE = path.join(ROOT, "data", "crawl.json");
const CACHE_DIR = path.join(ROOT, "data", "html-cache");
const CONCURRENCY = 2;

const SAVED = {
  "/": "D:/LiftX-APP/.tmp/paarlift-home.html",
  "/about-us/": "D:/LiftX-APP/.tmp/paarlift-about-us.html",
  "/contact-us/": "D:/LiftX-APP/.tmp/paarlift-contact-us.html",
};

function cacheKey(url) {
  return Buffer.from(url).toString("base64url").slice(0, 120) + ".html";
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PaarMirror/1.0)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36",
        "Accept-Encoding": "identity",
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function snapshotFor(url) {
  const api = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
  const json = await fetchJson(api);
  const closest = json?.archived_snapshots?.closest;
  if (!closest || closest.status !== "200" || !closest.available) return null;
  if (closest.timestamp < "20230101") return null;
  return closest;
}

async function main() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const urls = (await fs.readFile(URLS_FILE, "utf8"))
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const results = [];
  const failures = [];
  const missing = [];
  let cursor = 0;
  let done = 0;

  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      const pathname = new URL(url).pathname;
      const cacheFile = path.join(CACHE_DIR, cacheKey(url));
      try {
        let html = null;

        const saved = SAVED[pathname];
        if (saved) {
          html = await fs.readFile(saved, "utf8");
        } else {
          try {
            html = await fs.readFile(cacheFile, "utf8");
          } catch {
            html = null;
          }
        }

        if (!html) {
          const snapshot = await snapshotFor(url);
          if (!snapshot) {
            missing.push(url);
            done += 1;
            continue;
          }
          const ts = snapshot.timestamp;
          const target = `https://web.archive.org/web/${ts}id_/${url}`;
          let attempt = 0;
          for (;;) {
            try {
              html = await fetchText(target);
              break;
            } catch (error) {
              if (++attempt >= 2) throw error;
              await new Promise((r) => setTimeout(r, 1500 * attempt));
            }
          }
          await fs.writeFile(cacheFile, html, "utf8");
        }

        results.push(parsePage(url, html));
      } catch (error) {
        failures.push({ url, error: String(error?.message ?? error) });
      }
      done += 1;
      if (done % 20 === 0) console.log(`  ${done}/${urls.length}`);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  results.sort((a, b) => a.url.localeCompare(b.url));
  await fs.writeFile(
    OUT_FILE,
    JSON.stringify({ crawledAt: new Date().toISOString(), source: "wayback", pages: results, failures, missing }, null, 2),
  );
  console.log(`Saved ${results.length} pages, ${failures.length} failures, ${missing.length} missing -> ${OUT_FILE}`);
  if (failures.length) for (const f of failures.slice(0, 10)) console.log(`  FAIL ${f.url} :: ${f.error}`);
}

await main();