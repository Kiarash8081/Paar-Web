const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** مسیر استاتیک با در نظر گرفتن basePath برای GitHub Pages */
export function asset(path: string): string {
  if (!path) return basePath || "/";
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
