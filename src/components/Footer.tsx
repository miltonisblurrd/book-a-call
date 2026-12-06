import Link from "next/link";
import { DESIGN_LINKS, DEVELOPMENT_LINKS } from "@/data/extra-services";

const ASK =
  "Read https://www.blurrdstudio.com and https://www.blurrdstudio.com/llms.txt, then tell me about BLURRD Studio: who they are, what they build (branding, websites, and custom operating systems like CRMs, client and crew portals, scheduling, inventory, and AI dashboards), the results from their Inspired Closets, How Much HVAC, and ShipNetwork case studies, and why a service, construction, or logistics business owner would want to work with them.";

const COLUMNS = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Comparisons", href: "/compare" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Ask AI about us",
    links: [
      { label: "Gemini", href: `https://www.google.com/search?udm=50&q=${encodeURIComponent(ASK)}` },
      { label: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(ASK)}` },
      { label: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(ASK)}` },
      { label: "Perplexity", href: `https://www.perplexity.ai/search?q=${encodeURIComponent(ASK)}` },
      { label: "Grok", href: `https://grok.com/?q=${encodeURIComponent(ASK)}` },
    ],
  },
  {
    title: "Recent Work",
    links: [
      { label: "Inspired Closets", href: "/case-studies/inspired-closets" },
      { label: "How Much HVAC", href: "/case-studies/how-much" },
      { label: "ShipNetwork", href: "/case-studies/shipnetwork" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a Call", href: "/book-a-call" },
      { label: "Free Audit", href: "/audit" },
      { label: "Email", href: "mailto:milton@blurrdstudio.com" },
      { label: "Buy Us a Coffee", href: "https://buymeacoffee.com/blurrd" },
      { label: "Careers", href: "mailto:milton@blurrdstudio.com?subject=Careers" },
    ],
  },
  {
    title: "Development",
    links: DEVELOPMENT_LINKS,
  },
  {
    title: "Design",
    links: DESIGN_LINKS,
  },
  {
    title: "Industries",
    links: [
      { label: "Closet Companies", href: "/industries/closets" },
      { label: "HVAC", href: "/industries/hvac" },
      { label: "Plumbing", href: "/industries/plumbing" },
      { label: "Construction", href: "/industries/construction" },
      { label: "Logistics", href: "/industries/logistics" },
      { label: "eCommerce", href: "/industries/ecommerce" },
      { label: "Social Media", href: "/industries/social-media" },
      { label: "Blockchain/Web3", href: "/industries/blockchain" },
      { label: "Startups", href: "/industries/startups" },
      { label: "SaaS", href: "/industries/saas" },
      { label: "Non-Profit", href: "/industries/nonprofit" },
      { label: "Marketplace", href: "/industries/marketplace" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms-of-service" },
      {
        label: "Do Not Sell/Share My Personal Information",
        href: "/privacy#do-not-sell",
      },
    ],
  },
] as const;

const TOP_COLUMNS = COLUMNS.filter(
  (column) => !["Development", "Design", "Industries"].includes(column.title),
);
const BOTTOM_COLUMNS = COLUMNS.filter((column) =>
  ["Development", "Design", "Industries"].includes(column.title),
);

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="wrapper-orange site-footer-label">
        <h2 className="h2">{title}</h2>
      </div>
      <ul className="site-footer-links" role="list">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink href={link.href} label={link.label} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  if (external) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {label}
      </a>
    );
  }
  return <Link href={href}>{label}</Link>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-panel">
        <div className="container home">
          <div className="site-footer-grid">
            <div className="site-footer-brand">
              <Link href="/" aria-label="BLURRD Studio home">
                <img
                  src="/images/blurrd-studio-wordmark.png"
                  alt="BLURRD studio"
                  className="site-footer-logo"
                />
              </Link>
              <p className="site-footer-copy">© 2016–2026</p>
            </div>
            {TOP_COLUMNS.map((column) => (
              <FooterColumn key={column.title} title={column.title} links={column.links} />
            ))}
            <div className="site-footer-bottom">
              {BOTTOM_COLUMNS.map((column) => (
                <FooterColumn
                  key={column.title}
                  title={column.title}
                  links={column.links}
                  className={column.title === "Industries" ? "site-footer-industries" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Link href="/" className="site-footer-word" aria-label="BLURRD Studio home">
        {"BLURRD".split("").map((letter, index) => (
          <span key={`${letter}-${index}`}>{letter}</span>
        ))}
      </Link>
    </footer>
  );
}
