const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  laquo: "«", raquo: "»", zwnj: "\u200c", hellip: "…",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
};

export function decodeEntities(input) {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

export function clean(input) {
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

function mainContent(body) {
  const marker = body.search(/elementor-widget-theme-post-content/i);
  if (marker < 0) return body;
  const container = body.indexOf("elementor-widget-container", marker);
  if (container < 0) return body;
  const open = body.indexOf(">", container);
  if (open < 0) return body;

  let depth = 1;
  const re = /<div\b[^>]*>|<\/div>/gi;
  re.lastIndex = open + 1;
  let match;
  while ((match = re.exec(body))) {
    if (match[0].startsWith("</")) depth -= 1;
    else depth += 1;
    if (depth === 0) return body.slice(open + 1, match.index);
  }
  return body.slice(open + 1);
}

function imageSource(tag) {
  const raw = tag.match(/(?:data-src|src)=["']([^"']+)["']/i)?.[1] ?? "";
  const srcset = tag.match(/srcset=["']([^"']+)["']/i)?.[1] ?? "";
  const candidates = srcset
    .split(",")
    .map((part) => part.trim().split(/\s+/)[0])
    .filter(Boolean);
  const dotCom = candidates.find((url) => /paarlift\.com/i.test(url));
  if (/paarlift\.ir/i.test(raw) && dotCom) return dotCom;
  return raw;
}

export function parsePage(url, html) {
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
  const content = mainContent(body);
  for (const m of content.matchAll(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const text = clean(m[2]);
    if (text) headings.push({ level: Number(m[1]), text });
  }

  const paragraphs = [];
  for (const m of content.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = clean(m[1]);
    if (text.length > 25) paragraphs.push(text);
  }

  const buttons = [];
  for (const m of content.matchAll(/<a[^>]*class="[^"]*elementor-button[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const label = clean(m[1]);
    const href = m[0].match(/href=["']([^"']*)["']/i)?.[1] ?? "";
    if (label) buttons.push({ label, href });
  }

  const images = [];
  for (const m of content.matchAll(/<img[^>]+>/gi)) {
    const tag = m[0];
    const src = imageSource(tag);
    const alt = clean(tag.match(/alt=["']([^"']*)["']/i)?.[1] ?? "");
    if (/\.(jpe?g|png|webp|gif|svg)/i.test(src) && !/logo|icon|placeholder/i.test(src)) {
      images.push({ src, alt });
    }
  }
  for (const m of content.matchAll(/background-image:\s*url\(["']?([^"')]+)["']?\)/gi)) {
    const src = m[1];
    if (/\.(jpe?g|png|webp|gif)/i.test(src) && !/logo|icon|placeholder/i.test(src)) {
      images.push({ src: src.replace(/^https?:\/\/paarlift\.ir/i, "https://paarlift.com"), alt: "" });
    }
  }

  const links = [];
  for (const m of content.matchAll(/<a[^>]+href=["'](https?:\/\/paarlift\.com[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const label = clean(m[2]);
    if (label) links.push({ label, href: m[1] });
  }

  const prices = [...content.matchAll(/<span[^>]*class="[^"]*woocommerce-Price-amount[^"]*"[^>]*>([\s\S]*?)<\/span>/gi)]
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