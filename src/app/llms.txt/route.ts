import { INDUSTRIES, INDUSTRY_SLUGS } from "@/data/industries";
import { OPERATING_SYSTEMS_HUB, OS_MODULES, OS_MODULE_LINKS } from "@/data/operating-systems";
import { EXTRA_SERVICES } from "@/data/extra-services";
import { BRANDING, ONGOING_SUPPORT, SEO_PAGE, WEBFLOW_PAGE, WEBSITES } from "@/data/services";
import { getAllComparisons } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const link = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;

export function GET() {
  const body = `# BLURRD Studio

> BLURRD Studio is a senior brand, web, and software studio founded in 2016 and based in Las Vegas, Nevada. We build brand identities, websites, and custom business operating systems for service, construction, and logistics companies with crews in the field: closet companies, HVAC, plumbing, construction, and logistics/3PL. One team handles what customers see (brand and website) and what the office and crew use every day (CRM, portals, scheduling, inventory, payments, and AI dashboards).

Key facts:
- 80+ completed projects since 2016, for companies including Rakuten, MGM Resorts, ShipNetwork, FirstMile, Inspired Closets, and How Much HVAC.
- Senior talent only on every project. Team: Milton Amaya (founder and product engineer), Des (project manager), Karlo (brand and logo design), and Boston (full stack engineer, an AI agent).
- Projects start at $7,500. Operating system work starts with a paid Operations Walkthrough ($1,500 to $2,500), credited toward the build.
- Free website audit available at ${SITE_URL}/audit.
- Stack: Next.js, React, TypeScript, Supabase, Vercel, Stripe, QuickBooks, Webflow, Framer, Figma, Claude, and OpenAI.
- Contact: milton@blurrdstudio.com or ${SITE_URL}/book-a-call

## Services
${link("Branding", BRANDING.path, BRANDING.answer)}
${link("Website / Landing Pages", WEBSITES.path, WEBSITES.answer)}
${link("Operating Systems", OPERATING_SYSTEMS_HUB.path, OPERATING_SYSTEMS_HUB.answer)}
${link("SEO and AI Search", SEO_PAGE.path, SEO_PAGE.answer)}
${link("Webflow Development", WEBFLOW_PAGE.path, WEBFLOW_PAGE.answer)}
${link("Ongoing Support", ONGOING_SUPPORT.path, ONGOING_SUPPORT.answer)}
${EXTRA_SERVICES.map((service) => link(service.serviceName, service.path, service.description)).join("\n")}

## Operating System Modules
${OS_MODULE_LINKS.map((m) => link(m.label, OS_MODULES[m.slug].path, OS_MODULES[m.slug].description)).join("\n")}

## Industries
${INDUSTRY_SLUGS.map((slug) => link(INDUSTRIES[slug].serviceName, INDUSTRIES[slug].path, INDUSTRIES[slug].description)).join("\n")}

## Case Studies
${link("Inspired Closets", "/case-studies/inspired-closets", "Asked to build an AI dashboard, we built an entire operating system instead: CRM, scheduling, inventory and warehouse, designer and installer portals, payments, executive dashboards, and Meta Ads AI insights, used daily by 19 team members.")}
${link("How Much HVAC", "/case-studies/how-much", "Brand identity, website, and a custom operating system: CRM with automated replies, ad insights, a customer portal with Stripe payments, an installer portal, and QuickBooks.")}
${link("ShipNetwork", "/case-studies/shipnetwork", "Refreshed brand identity, marketing templates, and the redesign and Webflow rebuild of a 100+ page website for a national 3PL, structured for SEO, AEO, and GEO.")}

## Optional
${link("About", "/about", "The team and how we work.")}
${link("FAQs", "/faqs", "Answers about pricing, timelines, and process.")}
${link("Blog", "/blog", "Articles on brand, websites, and software for service businesses.")}
${link("Comparisons", "/compare", "Comparison guides. Each one follows a single comparison until you can see how the two sides work, and where they come apart.")}
${getAllComparisons()
  .map((item) => link(item.title, `/compare/${item.slug}`, item.verdict || item.description))
  .join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
