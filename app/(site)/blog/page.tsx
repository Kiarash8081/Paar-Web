import type { Metadata } from "next";
import { PostsList } from "@/features/content/components/posts-list";
import { getPosts } from "@/lib/db";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "مقالات",
  description: "مقالات، آموزش‌ها و اخبار فنی صنعت آسانسور از گروه دانش‌بنیان پارلیفت.",
  alternates: { canonical: "/blog" },
  openGraph: pageOpenGraph({
    title: "وبلاگ و مقالات فنی پارلیفت",
    description:
      "مقالات تخصصی تابلو فرمان، موتور گیرلس، درایو VVVF و تکنولوژی سبز آسانسور از تیم دانش‌بنیان پارلیفت.",
    path: "/blog",
  }),
};

export default function BlogPage() {
  const posts = getPosts(60);
  return (
    <PostsList
      title="وبلاگ و مقالات"
      description="جدیدترین مقالات، آموزش‌ها و مطالب تخصصی گروه پارلیفت درباره تابلو فرمان، موتور، سیستم کنترل و تکنولوژی سبز آسانسور."
      posts={posts}
    />
  );
}