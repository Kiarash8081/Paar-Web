import fs from "node:fs";
import path from "node:path";
import { parsePage } from "./parse-page.mjs";

const crawl = JSON.parse(fs.readFileSync("data/crawl.json", "utf8"));
const cacheDir = "data/html-cache";
let updated = 0;

for (const file of fs.readdirSync(cacheDir)) {
  if (!file.endsWith(".html")) continue;
  const url = Buffer.from(file.replace(/\.html$/, ""), "base64url").toString();
  const html = fs.readFileSync(path.join(cacheDir, file), "utf8");
  const parsed = parsePage(url, html);
  const index = crawl.pages.findIndex(
    (page) => page.url === url || page.path === parsed.path,
  );
  if (index < 0) continue;
  crawl.pages[index] = { ...crawl.pages[index], ...parsed };
  updated += 1;
  console.log(`${parsed.path} paragraphs=${parsed.paragraphs.length} images=${parsed.images.length}`);
}

fs.writeFileSync("data/crawl.json", JSON.stringify(crawl, null, 2));
console.log(`reparsed ${updated} pages`);