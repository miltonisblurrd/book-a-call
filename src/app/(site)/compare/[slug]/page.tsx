import { ArticleCard } from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";
import {
  getAllComparisons,
  getComparisonBySlug,
  getPublishedPostBySlug,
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
  return getAllComparisons().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getComparisonBySlug(slug);
  if (!item) return {};

  const title = item.titleTag || item.title;
  const description = item.metaDescription || item.description;
  const metadata = buildPageMetadata({
    title,
    description,
    path: `/compare/${slug}`,
    ogImage: item.ogImage,
    type: "article",
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: item.date,
      modifiedTime: item.date,
      authors: item.author ? [item.author] : undefined,
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const item = getComparisonBySlug(slug);
  if (!item) notFound();

  const others = getAllComparisons().filter((comparison) => comparison.slug !== slug);
  const path = `/compare/${slug}`;

  const headline = item.titleTag || item.title;
  const summary = item.metaDescription || item.description;
  const jsonLd = [
    articleSchema({
      title: headline,
      description: summary,
      path,
      image: item.ogImage,
      datePublished: item.date,
      dateModified: item.date,
      author: item.author,
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/compare" },
      { name: item.left && item.right ? `${item.left} vs ${item.right}` : item.title, path },
    ]),
    ...(item.faqs?.length
      ? [
          faqPageSchema(
            item.faqs.map((faq) => ({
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
            <Link href="/" className="text-paragraph u-text-gray">
              home
            </Link>
            <span className="text-paragraph u-text-gray"> → </span>
            <Link href="/compare" className="text-paragraph u-text-gray">
              comparisons
            </Link>
            {item.left && item.right && (
              <>
                <span className="text-paragraph u-text-gray"> → </span>
                <span className="text-paragraph u-text-gray">
                  {item.left} vs {item.right}
                </span>
              </>
            )}
          </div>
          <article>
            <header className="blog-post-header">
              <h1 className="blog-post-title">{item.title}</h1>
              <p className="blog-post-deck">{item.description}</p>
              <div className="blog-post-meta">
                <span className="blog-post-meta-category">Comparison</span>
                {item.date && (
                  <time dateTime={item.date}>Checked {formatPublishedDate(item.date)}</time>
                )}
                {item.author && <span>By {item.author}</span>}
              </div>
            </header>
            <div className="wrapper-blue u-mb-2 u-scroll-none blog-article">
              <div className="u-p-all-around w-richtext blog-content">
                <MDXRemote source={item.content} components={{ a: ArticleLink }} />
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="section u-pt-0">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Other comparisons</h2>
          </div>
          <div className="grid-3 u-p-0 blog-cards">
            {others.map((comparison) => (
              <ArticleCard
                key={comparison.slug}
                href={`/compare/${comparison.slug}`}
                title={
                  comparison.left && comparison.right
                    ? `${comparison.left} vs ${comparison.right}`
                    : comparison.title
                }
                description={comparison.verdict || comparison.description}
                category="Comparison"
              />
            ))}
          </div>
        </div>
      </section>
      <section className="section u-p-40-hero">
        <div className="container">
          <img
            loading="lazy"
            src="/images/Group-47609-1.svg"
            alt=""
            className="iimage-reviews u-text-center"
          />
          <h2 className="h1 u-text-center u-mt-2">
            <strong className="bold-text">Your business outgrew the spreadsheet.</strong>
          </h2>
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
