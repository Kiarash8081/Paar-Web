import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PostsList } from "@/features/content/components/posts-list";
import { getPage, getPosts } from "@/lib/db";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "اخبار",
  description: "آخرین اخبار و رویدادهای گروه دانش‌بنیان پارلیفت و صنعت آسانسور.",
  alternates: { canonical: "/news" },
  openGraph: pageOpenGraph({
    title: "اخبار پارلیفت",
    description: "آخرین اخبار، رویدادها و اطلاعیه‌های گروه دانش‌بنیان پارلیفت و صنعت آسانسور.",
    path: "/news",
  }),
};

export default function NewsPage() {
  const posts = getPosts(60);
  const newsPage = getPage("/news");
  const extraLinks = (newsPage?.links ?? [])
    .filter((link) => link.href.startsWith("https://paarlift.com/news/"))
    .slice(0, 6);

  return (
    <>
      <PostsList
        title="اخبار"
        description="آخرین اخبار، رویدادها و اطلاعیه‌های گروه پارلیفت."
        posts={posts}
      />
      {extraLinks.length ? (
        <div className="container pb-14">
          <h2 className="text-sm font-semibold text-brand">لینک‌های خبری</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {extraLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href.replace("https://paarlift.com", "") || "/news"}
                className="flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 text-sm transition-colors hover:border-brand"
              >
                {link.label}
                <ArrowLeft className="h-4 w-4 text-brand" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}