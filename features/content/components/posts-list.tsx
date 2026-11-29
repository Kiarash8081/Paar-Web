import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { PostRow } from "@/lib/db";

interface PostsListProps {
  title: string;
  description: string;
  posts: PostRow[];
}

export function PostsList({ title, description, posts }: PostsListProps) {
  return (
    <div className="container py-10 md:py-14">
      <nav aria-label="مسیر صفحه" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-brand">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {title}
          </li>
        </ol>
      </nav>

      <header className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-4 text-sm leading-8 text-muted-foreground">{description}</p>
      </header>

      {posts.length ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={post.url}
              className="group flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-brand"
            >
              <span className="text-[11px] font-medium text-brand">مقاله</span>
              <h2 className="mt-3 line-clamp-2 text-base font-semibold leading-7">{post.title}</h2>
              <p className="mt-2 line-clamp-4 flex-1 text-sm leading-7 text-muted-foreground">
                {post.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                ادامه مطلب
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-xl border bg-card p-6 text-sm text-muted-foreground">
          در حال حاضر مقاله‌ای ثبت نشده است. به‌زودی مطالب تازه در این بخش منتشر می‌شود.
        </p>
      )}
    </div>
  );
}