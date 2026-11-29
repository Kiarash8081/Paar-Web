import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const crawl = JSON.parse(fs.readFileSync("data/crawl.json", "utf8"));
const manifestPath = "data/images.json";
const outDir = path.join("public", "media", "paarlift", "cache");
fs.mkdirSync(outDir, { recursive: true });

const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};

const CHROME = /(clip-path-group|arabic-flag|frame-36|logo|favicon)/i;

const sources = new Set();
for (const page of crawl.pages) {
  for (const image of page.images ?? []) {
    const src = (image.src ?? "").trim();
    if (!/^https?:\/\//i.test(src)) continue;
    if (CHROME.test(src)) continue;
    sources.add(src);
  }
}

const EXT = /\.(jpe?g|png|webp|gif|svg)(?:$|\?)/i;
const targets = [...sources].filter((src) => EXT.test(src));
console.log(`images: ${targets.length} (already done: ${Object.keys(manifest).length})`);

function fileName(src) {
  const clean = src.split("?")[0];
  const match = clean.match(EXT);
  const ext = match ? match[0].toLowerCase().replace("jpeg", "jpg") : ".jpg";
  const hash = crypto.createHash("sha1").update(src).digest("hex").slice(0, 12);
  return `${hash}${ext}`;
}

async function tryDownload(src, stamp) {
  const target = `https://web.archive.org/web/${stamp}id_/${src}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  try {
    const res = await fetch(target, {
      signal: controller.signal,
      redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0" },
    });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    if (!type.startsWith("image/") && !type.includes("svg")) return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length < 1024) return null;
    return buffer;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

let ok = 0;
let failed = 0;
for (const src of targets) {
  const name = fileName(src);
  const local = `/media/paarlift/cache/${name}`;
  const disk = path.join(outDir, name);

  if (manifest[src] && fs.existsSync(path.join("public", manifest[src]))) {
    ok += 1;
    continue;
  }

  let buffer = null;
  for (const stamp of ["2024", "2023", "2025"]) {
    buffer = await tryDownload(src, stamp);
    if (buffer) break;
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }

  if (!buffer) {
    failed += 1;
    console.log(`FAIL ${src}`);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    continue;
  }

  fs.writeFileSync(disk, buffer);
  manifest[src] = local;
  const normalized = src.replace(/-\d+x\d+(?=\.\w+$)/, "");
  if (!manifest[normalized]) manifest[normalized] = local;
  ok += 1;
  console.log(`OK   ${src} -> ${local}`);
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`done: ok=${ok} failed=${failed} total=${Object.keys(manifest).length}`);