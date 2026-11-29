import fs from "node:fs/promises";
import path from "node:path";
import { parsePage } from "./parse-page.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_FILE = path.join(ROOT, "data", "crawl.json");
const CACHE_DIR = path.join(ROOT, "data", "html-cache");
const DELAY_MS = 6000;

function cacheKey(url) {
  return Buffer.from(url).toString("base64url").slice(0, 120) + ".html";
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, tries = 3) {
  for (let attempt = 1; ; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0 (compatible; PaarMirror/1.0)" },
      });
      if (res.status === 429) throw new Error("HTTP 429");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      if (attempt >= tries) throw error;
      await sleep(10000 * attempt);
    } finally {
      clearTimeout(timer);
    }
  }
}

async function getText(url, tries = 5) {
  for (let attempt = 1; ; attempt += 1) {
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
      if (res.status === 429) throw new Error("HTTP 429");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (error) {
      if (attempt >= tries) throw error;
      await sleep(15000 * attempt);
    } finally {
      clearTimeout(timer);
    }
  }
}

async function save(state) {
  state.pages.sort((a, b) => a.url.localeCompare(b.url));
  await fs.writeFile(OUT_FILE, JSON.stringify(state, null, 2));
}

async function main() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const state = JSON.parse(await fs.readFile(OUT_FILE, "utf8"));
  const failures = [...(state.failures ?? [])];
  state.failures = [];
  const tried = new Set();

  for (const failure of failures) {
    const url = failure.url;
    if (tried.has(url)) continue;
    tried.add(url);
    const cacheFile = path.join(CACHE_DIR, cacheKey(url));
    try {
      let html = null;
      try {
        html = await fs.readFile(cacheFile, "utf8");
      } catch {
        html = null;
      }
      if (!html) {
        const avail = await getJson(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`);
        const snapshot = avail?.archived_snapshots?.closest;
        if (!snapshot || snapshot.status !== "200") {
          state.missing = [...(state.missing ?? []), url];
          console.log(`MISS ${url}`);
          continue;
        }
        await sleep(DELAY_MS);
        html = await getText(`https://web.archive.org/web/${snapshot.timestamp}id_/${url}`);
        await fs.writeFile(cacheFile, html, "utf8");
        await sleep(DELAY_MS);
      }
      if (!state.pages.some((page) => page.url === url)) {
        state.pages.push(parsePage(url, html));
        console.log(`OK   ${decodeURIComponent(new URL(url).pathname)}`);
      }
    } catch (error) {
      state.failures.push({ url, error: String(error?.message ?? error) });
      console.log(`FAIL ${url} :: ${error?.message ?? error}`);
    }
    await save(state);
  }

  await save(state);
  console.log(`Done. pages=${state.pages.length} failures=${state.failures.length} missing=${state.missing.length}`);
}

await main();