import type { MetadataRoute } from "next";
import { connection } from "next/server";
import {
  getAllCaseStudies,
  getAllFaqs,
  getPublishedPosts,
} from "@/lib/content";
import { EXTRA_SERVICES } from "@/data/extra-services";
import { INDUSTRY_SLUGS } from "@/data/industries";
import { OS_MODULE_LINKS, osModuleHref } from "@/data/operating-systems";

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
  "/faqs",
  "/book-a-call",
  "/terms-of-service",
  "/privacy",
];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = "https://www.blurrdstudio.com";

  const routes: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  for (const post of getPublishedPosts()) {
    routes.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const faq of getAllFaqs()) {
    routes.push({
      url: `${base}/faqs/${faq.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const cs of getAllCaseStudies().filter((study) => study.slug !== "symphny")) {
    routes.push({
      url: `${base}/case-studies/${cs.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return routes;
}
