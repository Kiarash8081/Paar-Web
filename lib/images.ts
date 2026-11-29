import fs from "node:fs";
import path from "node:path";
import { asset } from "@/lib/asset";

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
  const mapped = images[src] ?? images[src.replace(/-\d+x\d+(?=\.\w+$)/, "")] ?? src;
  return mapped.startsWith("/") ? asset(mapped) : mapped;
}