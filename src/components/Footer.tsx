import Link from "next/link";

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
      { label: "Symphny", href: "/case-studies/symphny" },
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
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <div className="wrapper-orange site-footer-label">
                  <h2 className="h2">{column.title}</h2>
                </div>
                <ul className="site-footer-links" role="list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
