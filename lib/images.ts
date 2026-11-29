import fs from "node:fs";
import path from "node:path";

let cache: Record<string, string> | null = null;

function load(): Record<string, string> {
  if (cache) return cache;
  try {
    const file = path.join(process.cwd(), "data", "images.json");
    const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
    cache = parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    cache = {};
  }
  return cache;
}

export function localizeImage(src: string): string {
  if (!src) return src;
  const images = load();
  if (images[src]) return images[src];
  const normalized = src.replace(/-\d+x\d+(?=\.\w+$)/, "");
  return images[normalized] ?? src;
}