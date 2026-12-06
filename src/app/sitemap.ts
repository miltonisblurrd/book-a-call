import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import {
  getAllCaseStudies,
  getAllComparisons,
  getAllFaqs,
  getPublishedPosts,
} from "@/lib/content";
import { EXTRA_SERVICES } from "@/data/extra-services";
import { INDUSTRY_SLUGS } from "@/data/industries";
import { OS_MODULE_LINKS, osModuleHref } from "@/data/operating-systems";

function fileLastModified(...relativePaths: string[]) {
  const times = relativePaths.flatMap((relativePath) => {
    try {
      return [fs.statSync(path.join(process.cwd(), relativePath)).mtime];
    } catch {
      return [];
    }
  });
  if (times.length === 0) return undefined;
  return new Date(Math.max(...times.map((time) => time.getTime())));
}

const staticRoutes = [
  "",
  "/about",
  "/audit",
  "/services",
  "/services/branding",
  "/services/websites",
  "/services/operating-systems",
  ...OS_MODULE_LINKS.map((m) => osModuleHref(m.slug)),
  "/services/ongoing-support",
  "/industries",
  ...INDUSTRY_SLUGS.map((slug) => `/industries/${slug}`),
  "/las-vegas/branding",
  "/las-vegas/design",
  "/las-vegas/development",
  "/seo",
  "/webflow-development",
  "/shopify-development",
  ...EXTRA_SERVICES.map((service) => service.path),
  "/blog",
  "/compare",
  "/faqs",
  "/book-a-call",
  "/terms-of-service",
  "/privacy",
];

export const revalidate = 60;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.blurrdstudio.com";

  const routes: MetadataRoute.Sitemap = staticRoutes.map((routePath) => ({
    url: `${base}${routePath}`,
    changeFrequency: routePath === "" || routePath === "/blog" ? "weekly" : "monthly",
    priority: routePath === "" ? 1 : 0.8,
  }));

  for (const post of getPublishedPosts()) {
    routes.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: fileLastModified(`content/blog/${post.slug}.md`),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const comparison of getAllComparisons()) {
    routes.push({
      url: `${base}/compare/${comparison.slug}`,
      lastModified: fileLastModified(`content/compare/${comparison.slug}.md`),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const faq of getAllFaqs()) {
    routes.push({
      url: `${base}/faqs/${faq.slug}`,
      lastModified: fileLastModified(`content/faqs/${faq.slug}.md`),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  const fullCaseStudySlugs = new Set(["inspired-closets", "how-much", "shipnetwork"]);

  for (const cs of getAllCaseStudies().filter((study) => study.slug !== "symphny")) {
    routes.push({
      url: `${base}/case-studies/${cs.slug}`,
      lastModified: fileLastModified(
        `content/case-studies/${cs.slug}.md`,
        ...(fullCaseStudySlugs.has(cs.slug)
          ? ["content/case-studies/full-case-studies.json"]
          : [])
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return routes;
}
