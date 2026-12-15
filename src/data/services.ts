import type { LandingPage } from "@/data/landing-types";
import { OS_MODULE_LINKS, osModuleHref } from "@/data/operating-systems";

const SERVICE_LINKS = [
  { label: "Branding", href: "/services/branding" },
  { label: "Website / Landing Pages", href: "/services/websites" },
  { label: "Operating Systems", href: "/services/operating-systems" },
  { label: "Ongoing Support", href: "/services/ongoing-support" },
  { label: "SEO and AI Search", href: "/seo" },
  { label: "Webflow Development", href: "/webflow-development" },
];

const INDUSTRY_LINKS = [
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
];

export const relatedServices = (exclude: string) => ({
  title: "Related Services",
  items: SERVICE_LINKS.filter((link) => link.href !== exclude),
});

export const relatedIndustries = { title: "Industries We Serve", items: INDUSTRY_LINKS };

export const BRANDING: LandingPage = {
  path: "/services/branding",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Branding", path: "/services/branding" },
  ],
  title: "Brand Identity Design for Service Businesses | BLURRD Studio",
  description:
    "Brand identity for HVAC, closet, plumbing, construction, and logistics companies. Logo, color, type, and a brand portal so your trucks, site, and quotes all look like one company.",
  keywords: [
    "brand identity design",
    "branding for service business",
    "HVAC branding",
    "contractor branding",
    "logo design for construction company",
    "rebrand established business",
  ],
  serviceName: "Brand Identity Design",
  serviceType: "Branding",
  audience: "Established service, construction, and logistics companies",
  h1: "A brand as established as your business.",
  lead: "Logo, color, type, and visual language that looks the same on the truck, the website, the quote, and the uniform.",
  question: "What does a brand identity include?",
  answer:
    "A brand identity is the full system that makes your company recognizable: the logo and mark, color palette, typography, imagery style, and the rules for using them. We hand it off through a brand portal your whole team can open, with ready-to-use files for vehicles, signs, uniforms, social posts, documents, and your website, so the company looks like one company everywhere a customer sees it.",
  problems: [
    "The company is solid, but the logo still looks like it was made in a weekend.",
    "Your trucks, website, and invoices all look like different companies.",
    "Every new flyer or post starts from scratch because there are no templates.",
    "You're quoting bigger jobs, and the brand doesn't match the price.",
  ],
  valueTitle: "What a Strong Brand Does for a Service Business",
  values: [
    {
      title: "Gets remembered",
      body: "How Much HVAC's owner kept hearing the same question: how much? We turned it into a name and a chat-bubble mark that sets the company apart from every other HVAC van on the road.",
    },
    {
      title: "Earns bigger jobs",
      body: "Customers judge a company before they call. A brand that looks established makes higher prices feel justified.",
    },
    {
      title: "Stays consistent",
      body: "For ShipNetwork, stylescapes and reusable templates let the team produce social graphics and documents quickly without the brand drifting.",
    },
    {
      title: "Works everywhere",
      body: "We design for real use: vans, yard signs, uniforms, job packets, quotes, social, and the website, not just a logo on a white page.",
    },
  ],
  includedTitle: "What's Included",
  included: [
    { label: "Logo, mark, and lockups" },
    { label: "Color and type system" },
    { label: "Stylescapes and visual direction" },
    { label: "Brand guidelines" },
    { label: "Brand portal for your team" },
    { label: "Vehicle, sign, and uniform files" },
    { label: "Social and document templates" },
    { label: "Assets for web and software" },
  ],
  proof: ["how-much", "shipnetwork"],
  related: relatedServices("/services/branding"),
  faqs: [
    {
      q: "How much does branding cost?",
      a: "Projects start at $7,500. A focused identity costs less than a full rebrand with templates and rollout files. We scope it on a call.",
    },
    {
      q: "How long does a brand identity take?",
      a: "About two weeks for a focused identity, longer for a full rebrand with templates and rollout assets.",
    },
    {
      q: "Can you refresh our brand without losing the recognition we've built?",
      a: "Yes. A refresh keeps what customers already recognize and fixes what's holding the brand back. That's what we did for ShipNetwork.",
    },
    {
      q: "Do we get the source files?",
      a: "Yes. Every file, in every format, delivered through a brand portal your team can access anytime.",
    },
    {
      q: "Can you also build the website and software with the new brand?",
      a: "Yes. That's the advantage of one team. The brand carries straight into the website and the operating system your team uses.",
    },
  ],
  cta: "Ready for a brand that matches the business?",
};

export const WEBSITES: LandingPage = {
  path: "/services/websites",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Website / Landing Pages", path: "/services/websites" },
  ],
  title: "Custom Website Design & Development for Service Businesses | BLURRD",
  description:
    "Custom websites and landing pages for service, construction, and logistics companies. Built in Webflow, Framer, or Next.js, structured for Google and AI search, and designed to book jobs.",
  keywords: [
    "custom website design for service business",
    "contractor website design",
    "HVAC website design",
    "Webflow website development",
    "landing page design",
    "website for AI search",
  ],
  serviceName: "Website and Landing Page Design and Development",
  serviceType: "Web design and development",
  audience: "Service, construction, and logistics companies",
  h1: "A website that books the job.",
  lead: "Custom websites and landing pages built from scratch for your brand, fast to load, easy to update, and structured for Google and AI search.",
  question: "What should a service business website do?",
  answer:
    "Turn a visitor into a booked call or a quote request, and make the company look as established as it is. That means clear services, real work, proof, fast load times, a quote form that captures the right details, and content structured so Google and AI assistants like ChatGPT can understand and recommend you. If you want, the form can feed straight into your CRM so the lead never sits in an inbox.",
  problems: [
    "Your website was built years ago and you're embarrassed to send people to it.",
    "Leads come in through the form, then sit in an inbox until someone checks.",
    "Every text change means emailing a developer.",
    "You don't show up when someone asks ChatGPT for a company like yours.",
  ],
  valueTitle: "What You Get",
  values: [
    {
      title: "Built from scratch",
      body: "Every animation, visual, and line of code is built for your brand. No templates, no themes.",
    },
    {
      title: "The right platform",
      body: "Webflow or Framer when your team wants to edit pages themselves, Next.js when the site needs to connect to your software.",
    },
    {
      title: "Found by Google and AI",
      body: "Clean structure, schema, and answer-first content so search engines and AI assistants understand what you do. We did this for ShipNetwork's 100+ page rebuild.",
    },
    {
      title: "Connected to what happens next",
      body: "How Much HVAC's quote form became the front door to a full operating system: lead, appointment, job, and payment.",
    },
  ],
  includedTitle: "What's Included",
  included: [
    { label: "Strategy and site map" },
    { label: "Copy and page structure" },
    { label: "Custom design in Figma" },
    { label: "Webflow, Framer, or Next.js build" },
    { label: "Quote and booking forms" },
    { label: "SEO, schema, and AI search setup" },
    { label: "CMS for services and blog" },
    { label: "Launch, redirects, and analytics" },
  ],
  proof: ["shipnetwork", "how-much"],
  related: relatedServices("/services/websites"),
  faqs: [
    {
      q: "How much does a custom website cost?",
      a: "Projects start at $7,500. Price depends on the number of page types, custom features, and whether the site connects to your CRM or software.",
    },
    {
      q: "Webflow, Framer, or Next.js: which is right for us?",
      a: "Webflow or Framer if your team wants to edit content without a developer. Next.js if the site needs logins, a client portal, or a live connection to your operating system. We'll recommend one on the first call.",
    },
    {
      q: "Can you rebuild a big site without losing our Google rankings?",
      a: "Yes. We map every old URL, set up permanent redirects, and carry over what's ranking. ShipNetwork's 100+ page site was rebuilt this way.",
    },
    {
      q: "Do you write the copy?",
      a: "Yes. We write in plain language for owners and customers, structured so search engines and AI assistants can quote it.",
    },
    {
      q: "Can we start with a landing page?",
      a: "Yes. A single landing page for a service or campaign is a good way to see how we work before a full site.",
    },
  ],
  cta: "Ready for a website that books jobs?",
};

export const ONGOING_SUPPORT: LandingPage = {
  path: "/services/ongoing-support",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Ongoing Support", path: "/services/ongoing-support" },
  ],
  title: "Website & Software Support Retainer | BLURRD Studio",
  description:
    "Monthly support for your website and operating system: fixes, updates, new features, and a senior team that already knows your business.",
  keywords: [
    "website support retainer",
    "software maintenance service",
    "Webflow support",
    "custom software support",
    "monthly design and development retainer",
  ],
  serviceName: "Ongoing Website and Software Support",
  serviceType: "Website and software maintenance",
  audience: "Businesses with a BLURRD-built or existing website or software",
  h1: "A senior team on call after launch.",
  lead: "Fixes, updates, and new features for your website and software from the people who already know how your business runs.",
  question: "What does ongoing support cover?",
  answer:
    "Ongoing support is a monthly plan for keeping your website and operating system working and improving. It covers bug fixes, content and page updates, new features and modules, design requests, performance and security checks, and help when your team gets stuck. You work with the same senior team that built the system, so nobody has to learn your business from scratch.",
  problems: [
    "Your developer disappeared after launch.",
    "Small changes wait weeks because nobody owns the site.",
    "Your team has a list of features they want added to the system.",
  ],
  valueTitle: "Why Teams Keep Us On",
  values: [
    {
      title: "We already know the system",
      body: "No ramp-up, no re-explaining how your jobs flow. We built it, so we can change it quickly and safely.",
    },
    {
      title: "Software grows with the business",
      body: "Inspired Closets' platform started as a dashboard request. Modules keep getting added as the business finds new problems to solve.",
    },
    {
      title: "Weekly updates",
      body: "You always know what we shipped, what's next, and what's waiting on you.",
    },
    {
      title: "Design and development together",
      body: "New pages, new screens, and new brand assets from one team, so everything stays consistent.",
    },
  ],
  includedTitle: "What's Covered",
  included: [
    { label: "Bug fixes and updates" },
    { label: "New pages and content" },
    { label: "New features and modules" },
    { label: "Design requests" },
    { label: "Performance and security checks" },
    { label: "Hosting and uptime monitoring" },
  ],
  proof: ["inspired-closets", "how-much"],
  related: relatedServices("/services/ongoing-support"),
  faqs: [
    {
      q: "Do you support sites and software you didn't build?",
      a: "Yes, after a short review. We'll tell you what shape it's in and what we'd fix first.",
    },
    {
      q: "How does billing work?",
      a: "A flat monthly plan sized to how much you need. We scope it on a call.",
    },
    {
      q: "How fast do you respond?",
      a: "Urgent issues are handled first. Everything else goes into a shared list with weekly updates.",
    },
  ],
  cta: "Want a team that sticks around after launch?",
};

export const SEO_PAGE: LandingPage = {
  path: "/seo",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "SEO and AI Search", path: "/seo" },
  ],
  title: "SEO & AI Search Optimization (AEO, GEO) for Service Businesses | BLURRD",
  description:
    "Get found on Google and recommended by ChatGPT, Gemini, Claude, and Perplexity. Technical SEO, schema, and answer-first content for service, construction, and logistics companies.",
  keywords: [
    "SEO for service business",
    "AI search optimization",
    "answer engine optimization",
    "generative engine optimization",
    "get recommended by ChatGPT",
    "local SEO for contractors",
  ],
  serviceName: "SEO and AI Search Optimization",
  serviceType: "Search engine optimization",
  audience: "Service, construction, and logistics companies",
  h1: "Get found on Google and recommended by AI.",
  lead: "Technical SEO, schema, and answer-first content so search engines and AI assistants understand what you do and who you do it for.",
  question: "What is AI search optimization (AEO and GEO)?",
  answer:
    "AI search optimization is making your website easy for AI assistants like ChatGPT, Gemini, Claude, and Perplexity to understand, trust, and quote. Answer engine optimization (AEO) structures pages so a direct question gets a direct answer. Generative engine optimization (GEO) makes sure your services, locations, proof, and pricing are clear enough for an AI to recommend you. It builds on traditional SEO: fast pages, clean structure, schema markup, and content that answers what customers actually ask.",
  problems: [
    "You rank for your company name and nothing else.",
    "Customers ask ChatGPT for a company like yours, and it names your competitor.",
    "Your service pages say what you do but never answer the questions people search.",
  ],
  valueTitle: "What We Do",
  values: [
    {
      title: "Technical foundation",
      body: "Fast load times, clean URLs, redirects, sitemaps, and schema markup on every page so search engines and AI can read the site.",
    },
    {
      title: "Answer-first content",
      body: "Service and industry pages that lead with a direct answer, then back it up with proof, pricing context, and FAQs.",
    },
    {
      title: "Built into the rebuild",
      body: "For ShipNetwork's 100+ page Webflow rebuild, we organized content with AEO and GEO in mind alongside traditional SEO.",
    },
    {
      title: "Plain reporting",
      body: "What changed, what's ranking, and what's next, without vanity metrics.",
    },
  ],
  includedTitle: "What's Included",
  included: [
    { label: "SEO and AI visibility audit" },
    { label: "Keyword and question research" },
    { label: "Schema markup on every page" },
    { label: "Service and industry pages" },
    { label: "llms.txt and AI crawler setup" },
    { label: "Google Business Profile cleanup" },
  ],
  proof: ["shipnetwork"],
  related: relatedServices("/seo"),
  faqs: [
    {
      q: "Can you guarantee we'll show up in ChatGPT?",
      a: "No one honestly can. What we can do is make your site the clearest, best-structured source about what you do, which is what AI assistants rely on.",
    },
    {
      q: "Is AI search replacing Google?",
      a: "Not replacing, adding to it. The same foundation (fast pages, clear structure, real answers) helps you in both.",
    },
    {
      q: "Where do we start?",
      a: "With a free audit. We'll show you how your site looks to Google and to AI assistants, and what we'd fix first.",
    },
  ],
  cta: "Want to be the company AI recommends?",
};

export const WEBFLOW_PAGE: LandingPage = {
  path: "/webflow-development",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Webflow Development", path: "/webflow-development" },
  ],
  title: "Webflow Design & Development Agency | BLURRD Studio",
  description:
    "Custom Webflow websites and large Webflow rebuilds with reusable components, CMS collections, and faster load times. Your team edits content without a developer.",
  keywords: [
    "Webflow development agency",
    "Webflow designer",
    "Webflow website rebuild",
    "Webflow CMS development",
    "migrate to Webflow",
  ],
  serviceName: "Webflow Design and Development",
  serviceType: "Webflow development",
  audience: "Companies that want to manage their own website content",
  h1: "Webflow sites your team can update.",
  lead: "Custom Webflow design and development with reusable components and CMS collections, so marketing can ship pages without waiting on a developer.",
  question: "When is Webflow the right choice?",
  answer:
    "Webflow is the right choice when your team wants to publish and edit pages themselves, and the site doesn't need logins or a live connection to custom software. It's fast, secure, and visual to edit. Built right, with components and CMS collections, a Webflow site can run 100+ pages without turning into a mess. If you need portals or app features, we'll build in Next.js instead.",
  problems: [
    "Your site is on a theme nobody wants to touch.",
    "Your Webflow site has grown into hundreds of one-off pages.",
    "Marketing waits on a developer for every landing page.",
  ],
  valueTitle: "How We Build in Webflow",
  values: [
    {
      title: "Components, not copies",
      body: "Reusable layouts and components mean a change in one place updates the whole site.",
    },
    {
      title: "CMS-driven pages",
      body: "Services, locations, case studies, and blog posts come from CMS collections your team manages.",
    },
    {
      title: "Proven at scale",
      body: "We rebuilt ShipNetwork's 100+ page website in Webflow, improving load times and CMS management.",
    },
    {
      title: "Ready for search",
      body: "Clean structure, schema, and redirects so you don't lose rankings in the move.",
    },
  ],
  includedTitle: "What's Included",
  included: [
    { label: "Custom design in Figma" },
    { label: "Webflow build" },
    { label: "Component and class system" },
    { label: "CMS collections" },
    { label: "Migration and redirects" },
    { label: "Team training" },
  ],
  proof: ["shipnetwork"],
  related: relatedServices("/webflow-development"),
  faqs: [
    {
      q: "Can you migrate our WordPress site to Webflow?",
      a: "Yes, including content, URL mapping, and permanent redirects.",
    },
    {
      q: "Will our team be able to edit the site?",
      a: "Yes. We set up the CMS and show your team how to publish pages and posts.",
    },
    {
      q: "How much does a Webflow site cost?",
      a: "Projects start at $7,500, depending on page types and CMS needs.",
    },
  ],
  cta: "Ready for a Webflow site your team can run?",
};

export const SHOPIFY_PAGE: LandingPage = {
  path: "/shopify-development",
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Shopify Development", path: "/shopify-development" },
  ],
  title: "Shopify Store Design & Development for Service Brands | BLURRD Studio",
  description:
    "Custom Shopify stores for service companies that sell products, parts, or equipment online. Branded design, clean product pages, and connections to the rest of your business.",
  keywords: [
    "Shopify development",
    "custom Shopify store design",
    "Shopify for HVAC equipment",
    "sell products online service business",
    "Shopify designer",
  ],
  serviceName: "Shopify Store Design and Development",
  serviceType: "Ecommerce development",
  audience: "Service businesses that sell products or equipment",
  h1: "Sell products online without a second brand.",
  lead: "Headless commerce and headless Shopify, including Shopify Hydrogen when the storefront is custom, for service companies that also sell equipment, parts, or products.",
  question: "When should a service business use Shopify?",
  answer:
    "When you sell physical products online: equipment, parts, filters, organizers, or merch. Shopify handles checkout, taxes, and shipping reliably, so we focus on making the store look like your brand, making product pages clear, and connecting orders to the rest of your business. If you only sell services, a booking flow on your website is usually the better fit.",
  problems: [
    "Your store looks like a different company than your website.",
    "Customers call to ask questions the product page should answer.",
    "Online orders don't connect to the rest of your operation.",
  ],
  valueTitle: "What You Get",
  values: [
    {
      title: "On-brand store",
      body: "Custom theme work so the store matches your trucks, website, and quotes.",
    },
    {
      title: "Clear product pages",
      body: "Specs, sizing, and answers up front, so fewer customers need to call.",
    },
    {
      title: "Connected operations",
      body: "Orders can feed your inventory and customer records instead of living in a silo.",
    },
    {
      title: "Search-ready",
      body: "Product schema and clean structure for Google and AI shopping results.",
    },
  ],
  includedTitle: "What's Included",
  included: [
    { label: "Store design" },
    { label: "Theme customization" },
    { label: "Product and collection setup" },
    { label: "Payments and shipping setup" },
    { label: "Inventory and CRM connections" },
    { label: "Launch and training" },
  ],
  proof: ["how-much"],
  related: relatedServices("/shopify-development"),
  faqs: [
    {
      q: "Can you redesign our existing Shopify store?",
      a: "Yes. We can redesign the theme without rebuilding your products and orders.",
    },
    {
      q: "Can Shopify connect to our custom software?",
      a: "Yes. Orders and customers can sync to your CRM and inventory.",
    },
    {
      q: "How much does a Shopify store cost?",
      a: "Projects start at $7,500, scoped by catalog size and custom features.",
    },
  ],
  cta: "Ready to sell online under one brand?",
};

const LV_CRUMBS = (name: string, path: string) => [
  { name: "Las Vegas", path: "/las-vegas/branding" },
  { name, path },
];

export const LV_BRANDING: LandingPage = {
  ...BRANDING,
  path: "/las-vegas/branding",
  crumbs: LV_CRUMBS("Branding", "/las-vegas/branding"),
  title: "Las Vegas Branding Agency for Service Businesses | BLURRD Studio",
  description:
    "Las Vegas branding studio for HVAC, closet, plumbing, construction, and logistics companies. Logo, color, type, and brand systems that look right on the truck and the website.",
  keywords: [
    "Las Vegas branding agency",
    "branding agency Las Vegas",
    "Las Vegas logo design",
    "Henderson branding",
    "Las Vegas contractor branding",
  ],
  areaServed: "Las Vegas, NV",
  h1: "Las Vegas branding for companies that do real work.",
  lead: "A Las Vegas brand studio for service, construction, and logistics companies. Logo, color, type, and assets that look right on the van, the yard sign, and the website.",
  question: "Why hire a Las Vegas branding studio?",
  answer:
    "Because the valley is crowded with trucks that look the same. A local studio knows the market you're competing in, can meet in person, and can see your vehicles, shop, and job sites. We're based in Las Vegas and have built brands for local service companies like How Much HVAC, plus national companies like ShipNetwork and Rakuten.",
  related: { title: "Las Vegas Services", items: [
    { label: "Las Vegas Websites", href: "/las-vegas/design" },
    { label: "Las Vegas Software", href: "/las-vegas/development" },
    { label: "Branding", href: "/services/branding" },
  ] },
  cta: "Ready to stand out in Las Vegas?",
};

export const LV_WEBSITES: LandingPage = {
  ...WEBSITES,
  path: "/las-vegas/design",
  crumbs: LV_CRUMBS("Websites", "/las-vegas/design"),
  title: "Las Vegas Web Design for Service Businesses | BLURRD Studio",
  description:
    "Las Vegas web design and development for HVAC, plumbing, closet, construction, and logistics companies. Custom sites built to book jobs and get found on Google and AI search.",
  keywords: [
    "Las Vegas web design",
    "web design Las Vegas",
    "Las Vegas website developer",
    "Henderson web design",
    "Las Vegas contractor website",
  ],
  areaServed: "Las Vegas, NV",
  h1: "Las Vegas websites that book the job.",
  lead: "Custom websites for Las Vegas service companies, built to rank locally, show up in AI search, and turn visits into booked calls.",
  question: "What makes a Las Vegas service website rank and convert?",
  answer:
    "Clear service pages for the areas you actually serve (Las Vegas, Henderson, Summerlin, North Las Vegas), fast load times on a phone, real photos of your work, reviews, and a quote form that captures the job details. Add schema and answer-first content, and both Google and AI assistants can understand exactly where and what you do.",
  related: { title: "Las Vegas Services", items: [
    { label: "Las Vegas Branding", href: "/las-vegas/branding" },
    { label: "Las Vegas Software", href: "/las-vegas/development" },
    { label: "Website / Landing Pages", href: "/services/websites" },
  ] },
  cta: "Ready to own local search in Las Vegas?",
};

export const LV_SOFTWARE: LandingPage = {
  path: "/las-vegas/development",
  crumbs: LV_CRUMBS("Software", "/las-vegas/development"),
  title: "Las Vegas Custom Software Development | BLURRD Studio",
  description:
    "Las Vegas custom software for service businesses: CRM, client and crew portals, scheduling, inventory, and payments. Built in Las Vegas by a senior team.",
  keywords: [
    "Las Vegas software development",
    "custom software Las Vegas",
    "Las Vegas app developer",
    "Las Vegas CRM development",
    "Henderson software company",
  ],
  serviceName: "Custom Software Development in Las Vegas",
  serviceType: "Custom software development",
  audience: "Las Vegas service, construction, and logistics companies",
  areaServed: "Las Vegas, NV",
  h1: "Las Vegas software built around your business.",
  lead: "Custom CRMs, portals, scheduling, and inventory systems for Las Vegas service companies, built by a local senior team.",
  question: "Why work with a Las Vegas software team?",
  answer:
    "Because the best software comes from watching how the work actually happens. Being local means we can walk your warehouse, ride along with a crew, and sit with the office before we design anything. That's how we built the operating system Inspired Closets Las Vegas runs on, used every day by 19 team members across management, design, install, and the warehouse.",
  problems: OPERATING_PROBLEMS(),
  valueTitle: "What We Build",
  values: [
    {
      title: "Custom CRM",
      body: "Leads, customers, and projects in one place, connected to everything after the sale.",
    },
    {
      title: "Crew and client portals",
      body: "Phone-first screens for installers and a branded portal for your customers.",
    },
    {
      title: "Scheduling and inventory",
      body: "One schedule for every team and a real view of what's in the warehouse.",
    },
    {
      title: "Payments and AI insights",
      body: "Stripe and QuickBooks connected, and dashboards that explain the numbers.",
    },
  ],
  includedTitle: "Modules",
  included: OS_MODULE_LINKS.map((m) => ({ label: m.label, href: osModuleHref(m.slug) })),
  proof: ["inspired-closets", "how-much"],
  related: { title: "Las Vegas Services", items: [
    { label: "Las Vegas Branding", href: "/las-vegas/branding" },
    { label: "Las Vegas Websites", href: "/las-vegas/design" },
    { label: "Operating Systems", href: "/services/operating-systems" },
  ] },
  faqs: [
    {
      q: "Do you meet in person in Las Vegas?",
      a: "Yes. For software projects, we like to see the office, the warehouse, and a crew in action before designing anything.",
    },
    {
      q: "How much does custom software cost?",
      a: "Projects start at $7,500, usually built in phases starting with the module that fixes the most daily pain.",
    },
    {
      q: "Do you work with companies outside Las Vegas?",
      a: "Yes. We work with companies across the U.S., and local clients get the bonus of in-person sessions.",
    },
  ],
  cta: "Ready to run your Las Vegas business on one system?",
};

function OPERATING_PROBLEMS() {
  return [
    "One person keeps the master spreadsheet, and the business stops when they're out.",
    "The schedule lives on a whiteboard, and crews find out about changes by text.",
    "Nobody knows what's in the warehouse until someone walks out and counts.",
  ];
}
