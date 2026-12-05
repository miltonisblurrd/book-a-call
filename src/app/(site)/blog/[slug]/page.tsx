import BlogRecentArticles from "@/components/BlogRecentArticles";
import JsonLd from "@/components/JsonLd";
import {
  getPublishedPostBySlug,
  getPublishedPosts,
  getRecentPosts,
} from "@/lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  buildPageMetadata,
  faqPageSchema,
} from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

function ArticleLink({ href, children, ...props }: ComponentProps<"a">) {
  if (typeof href === "string") {
    const match = href.match(/^\/blog\/([^/#?]+)/);
    if (match && !getPublishedPostBySlug(decodeURIComponent(match[1]))) {
      return <span>{children}</span>;
    }
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function formatPublishedDate(date: string) {
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogImage: post.ogImage,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) notFound();

  const recentPosts = getRecentPosts(slug, 3);
  const path = `/blog/${slug}`;

  const jsonLd = [
    articleSchema({
      title: post.title,
      description: post.description,
      path,
      image: post.ogImage,
      datePublished: post.date,
      dateModified: post.date,
      author: post.author,
    }),
    breadcrumbSchema([
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
    ...(post.faqs?.length
      ? [
          faqPageSchema(
            post.faqs.map((faq) => ({
              question: faq.question,
              answer: faq.answer,
            }))
          ),
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="section u-p-40-hero">
        <div className="container">
          <div className="wrapper-breadcrumb u-mb-2">
            <Link href="/blog" className="text-paragraph u-text-gray">
              blogs
            </Link>
            {post.category && (
              <>
                <span className="text-paragraph u-text-gray"> → </span>
                <span className="text-paragraph u-text-gray">{post.category}</span>
              </>
            )}
          </div>
          <article>
            <header className="blog-post-header">
              <h1 className="blog-post-title">{post.title}</h1>
              <p className="blog-post-deck">{post.description}</p>
              <div className="blog-post-meta">
                {post.category && (
                  <span className="blog-post-meta-category">{post.category}</span>
                )}
                {post.date && (
                  <time dateTime={post.date}>
                    Published {formatPublishedDate(post.date)}
                  </time>
                )}
                {post.author && <span>By {post.author}</span>}
              </div>
            </header>
            <div className="wrapper-blue u-mb-2 u-scroll-none blog-article">
              <div className="u-p-all-around w-richtext blog-content">
                <MDXRemote source={post.content} components={{ a: ArticleLink }} />
              </div>
            </div>
          </article>
        </div>
      </section>
      <BlogRecentArticles posts={recentPosts} />
      <section className="section u-p-40-hero">
        <div className="container">
          <img
            loading="lazy"
            src="/images/Group-47609-1.svg"
            alt=""
            className="iimage-reviews u-text-center"
          />
          <h1 className="h1 u-text-center u-mt-2">
            <strong className="bold-text">Your business outgrew the spreadsheet.</strong>
          </h1>
          <div className="wrapper-buttons u-mt-2 u-text-center">
            <Link href="/book-a-call" className="btn u-mr-2 w-button">
              Start a Project
            </Link>
            <Link href="/audit" className="btn white w-button">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
