import BlogArticleExplorer from "@/components/BlogArticleExplorer";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { getPublishedPosts } from "@/lib/content";
import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from "@/lib/seo";
import CloseCta from "@/components/CloseCta";
import type { Metadata } from "next";
import { connection } from "next/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog: Branding, Websites & Software for Service Businesses | BLURRD",
  description:
    "Plain-language articles for owners of service, construction, and logistics companies on branding, websites, AI search, CRMs, and custom software.",
  path: "/blog",
});

export default async function BlogPage() {
  await connection();
  const posts = getPublishedPosts();
  const articles = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    category: post.category,
    tags: post.tags,
  }));

  const jsonLd = [
    collectionPageSchema({
      name: "BLURRD Studio Blog",
      description:
        "Articles and insights on branding, design, development, and digital strategy.",
      path: "/blog",
      items: posts.map((post) => ({
        name: post.title,
        path: `/blog/${post.slug}`,
      })),
    }),
    breadcrumbSchema([{ name: "Blog", path: "/blog" }]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }]}
        title="Plain answers for owners who run real businesses."
        lead="Branding, websites, AI search, CRMs, and custom software, written for service, construction, and logistics companies."
      />
      <div className="home-rule" />
      <BlogArticleExplorer articles={articles} />

      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
