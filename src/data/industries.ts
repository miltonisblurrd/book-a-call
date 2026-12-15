import type { LandingPage } from "@/data/landing-types";
import { osModuleHref } from "@/data/operating-systems";

export const INDUSTRY_SLUGS = [
  "closets",
  "hvac",
  "plumbing",
  "construction",
  "logistics",
  "ecommerce",
  "social-media",
  "blockchain",
  "startups",
  "saas",
  "nonprofit",
  "marketplace",
] as const;
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

const crumbs = (name: string, slug: IndustrySlug) => [
  { name: "Industries", path: "/industries" },
  { name, path: `/industries/${slug}` },
];

const otherIndustries = (slug: IndustrySlug) => ({
  title: "Other Industries",
  items: [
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
  ].filter((item) => item.href !== `/industries/${slug}`),
});

export const INDUSTRIES: Record<IndustrySlug, LandingPage & { card: string }> = {
  closets: {
    card: "Design, install, and warehouse teams sharing one schedule, one inventory, and one customer record.",
    path: "/industries/closets",
    crumbs: crumbs("Closet Companies", "closets"),
    title: "Software, Branding & Websites for Closet Companies | BLURRD Studio",
    description:
      "Custom software for closet and home organization companies: CRM, designer and installer portals, scheduling, inventory, and payments. Built for Inspired Closets.",
    keywords: [
      "closet company software",
      "software for closet installers",
      "closet design business CRM",
      "home organization business software",
      "closet franchise software",
    ],
    serviceName: "Software, Branding, and Websites for Closet Companies",
    serviceType: "Custom software development",
    audience: "Closet and home organization companies",
    h1: "The operating system for closet companies.",
    lead: "Closet design software for designers, installers, and the warehouse: leads, projects, schedules, materials, and payments on one system.",
    question: "What software does a closet company need?",
    answer:
      "A closet company runs three businesses at once: design consultations, custom installs, and a warehouse full of expensive materials. The software has to connect all three. Designers need their leads and appointments, installers need job packets and material lists on their phone, the warehouse needs receiving and stock tracking, and management needs to see it all. Generic CRMs cover the sale and stop there.",
    problems: [
      "Project details live in a spreadsheet one person maintains.",
      "Installers get printed job packets and a photo of the whiteboard.",
      "You reorder materials you already had in the warehouse.",
      "Designers work out of a franchise CRM that doesn't fit their day.",
    ],
    valueTitle: "What We Built for Inspired Closets",
    values: [
      {
        title: "CRM and project management",
        body: "Replaced the manually maintained Excel spreadsheet with structured project data the whole team can access.",
      },
      {
        title: "Designer and installer portals",
        body: "Designers see their leads, projects, and schedules. Installers see assignments, job details, and materials on their phone.",
      },
      {
        title: "Inventory and warehouse",
        body: "Materials, stock movements, receiving, and scanning, tied to the projects that use them.",
      },
      {
        title: "Dashboards and AI",
        body: "Owner and GM dashboards plus Meta Ads insights, read-only, with humans in control of changes.",
      },
    ],
    includedTitle: "Modules for Closet Companies",
    included: [
      { label: "Custom CRM", href: osModuleHref("custom-crm") },
      { label: "Crew Portal", href: osModuleHref("crew-portal") },
      { label: "Scheduling and Dispatch", href: osModuleHref("scheduling-and-dispatch") },
      { label: "Inventory and Warehouse", href: osModuleHref("inventory-and-warehouse") },
      { label: "Payments and Invoicing", href: osModuleHref("payments-and-invoicing") },
      { label: "AI Dashboards", href: osModuleHref("ai-dashboards") },
    ],
    proof: ["inspired-closets"],
    related: otherIndustries("closets"),
    faqs: [
      {
        q: "Does this work for closet franchises?",
        a: "Yes. Inspired Closets is a franchise location. The system works alongside the franchise's required CRM while giving designers and installers tools built for their day.",
      },
      {
        q: "How many people use the Inspired Closets system?",
        a: "19 team members across management, design, installation, and the warehouse.",
      },
      {
        q: "Can you also do our website and branding?",
        a: "Yes. We do brand, website, and software as one team.",
      },
    ],
    cta: "Ready to run your closet company on one system?",
  },

  hvac: {
    card: "Leads, service calls, installer schedules, and invoices in one place instead of a whiteboard and a spreadsheet.",
    path: "/industries/hvac",
    crumbs: crumbs("HVAC", "hvac"),
    title: "HVAC Branding, Websites & Custom Software | BLURRD Studio",
    description:
      "Branding, websites, and custom software for HVAC companies: lead tracking, CRM, customer portal, installer portal, scheduling, and Stripe and QuickBooks payments.",
    keywords: [
      "HVAC company software",
      "HVAC CRM custom",
      "HVAC website design",
      "HVAC branding",
      "HVAC customer portal",
      "HVAC marketing website",
    ],
    serviceName: "Branding, Websites, and Software for HVAC Companies",
    serviceType: "Branding, web design, and software development",
    audience: "HVAC companies",
    h1: "Brand, website, and software for HVAC companies.",
    lead: "HVAC dispatch software and HVAC scheduling live with the brand and the website: one team builds what customers see and what your techs use.",
    question: "What does an HVAC company need online?",
    answer:
      "A brand people remember from the van, a website that turns searches into quote requests, and a system behind it that handles what happens next: fast replies to new leads, scheduling, a crew portal for installers, a customer portal for appointments and payments, and records of every job. How Much HVAC has all of it, built by us, from the logo to the installer portal.",
    problems: [
      "Every HVAC van in town looks the same.",
      "Leads come in after hours and nobody replies until morning.",
      "You can't tell which services your ads are actually selling.",
      "Customers call the office to ask when the tech is coming.",
    ],
    valueTitle: "What We Built for How Much HVAC",
    values: [
      {
        title: "A name people remember",
        body: "The owner kept getting asked 'how much?' We turned it into the brand, with a chat bubble mark that stands out from typical local HVAC companies.",
      },
      {
        title: "A website that captures the job",
        body: "Designed and developed from scratch to explain services clearly and make it easy to request a quote.",
      },
      {
        title: "CRM with automated replies",
        body: "New leads get a fast response and land in a CRM that connects them to appointments, jobs, and history.",
      },
      {
        title: "Customer and installer portals",
        body: "Customers track appointments and pay with Stripe. Installers upload notes and before-and-after photos to the job record.",
      },
    ],
    includedTitle: "Modules for HVAC Companies",
    included: [
      { label: "Lead Tracking", href: osModuleHref("lead-tracking") },
      { label: "Custom CRM", href: osModuleHref("custom-crm") },
      { label: "Client Portal", href: osModuleHref("client-portal") },
      { label: "Crew Portal", href: osModuleHref("crew-portal") },
      { label: "Scheduling and Dispatch", href: osModuleHref("scheduling-and-dispatch") },
      { label: "Payments and Invoicing", href: osModuleHref("payments-and-invoicing") },
    ],
    proof: ["how-much"],
    related: otherIndustries("hvac"),
    faqs: [
      {
        q: "Why not use ServiceTitan or Housecall Pro?",
        a: "If they fit your workflow and budget, use them. Owners come to us when they're paying for features they don't use, missing ones they need, or want their brand front and center in the customer experience.",
      },
      {
        q: "Can you start with just the website?",
        a: "Yes. How Much HVAC started as a brand and website project. The software came later, once the leads started coming in.",
      },
      {
        q: "Does it connect to QuickBooks?",
        a: "Yes. How Much HVAC runs Stripe for customer payments and QuickBooks for accounting.",
      },
    ],
    cta: "Ready to run your HVAC company on one system?",
  },

  plumbing: {
    card: "A site that books jobs and a system the office and the crew both use after the call comes in.",
    path: "/industries/plumbing",
    crumbs: crumbs("Plumbing", "plumbing"),
    title: "Plumbing Company Websites, Branding & Software | BLURRD Studio",
    description:
      "Websites, branding, and custom software for plumbing companies: booking forms, lead tracking, dispatch, a tech portal for job photos, and online payments.",
    keywords: [
      "plumbing website design",
      "plumbing company branding",
      "plumbing CRM",
      "plumbing dispatch software",
      "plumber booking website",
    ],
    serviceName: "Branding, Websites, and Software for Plumbing Companies",
    serviceType: "Branding, web design, and software development",
    audience: "Plumbing companies",
    h1: "Plumbing companies that look as good as their work.",
    lead: "Plumbing scheduling software and plumbing dispatch sit behind a brand and website that win the emergency call and get the right tech there.",
    question: "What should a plumbing company's website and software do?",
    answer:
      "Win the call when something breaks, then keep the job organized. The website needs fast mobile pages, clear service areas, and one-tap calling or booking. Behind it, the office needs every call and form in one lead list, dispatch that updates the tech's phone, a place for techs to log notes and photos, and online payment so invoices don't sit open.",
    problems: [
      "Emergency calls go to whoever shows up first on Google.",
      "Dispatch happens by phone call and group text.",
      "Job photos and notes never make it back to the office.",
    ],
    valueTitle: "What We Build for Plumbers",
    values: [
      {
        title: "A brand people call back",
        body: "A name and look customers remember the next time something leaks, on the van, the invoice, and the website.",
      },
      {
        title: "Mobile-first website",
        body: "Fast pages, clear service areas, and booking that works on a phone in a flooded kitchen.",
      },
      {
        title: "Dispatch to the tech's phone",
        body: "Jobs, addresses, and notes in a crew portal that updates when the office changes the schedule.",
      },
      {
        title: "Paid before the truck leaves",
        body: "Online invoices and payments tied to the job record and QuickBooks.",
      },
    ],
    includedTitle: "Modules for Plumbing Companies",
    included: [
      { label: "Lead Tracking", href: osModuleHref("lead-tracking") },
      { label: "Custom CRM", href: osModuleHref("custom-crm") },
      { label: "Scheduling and Dispatch", href: osModuleHref("scheduling-and-dispatch") },
      { label: "Crew Portal", href: osModuleHref("crew-portal") },
      { label: "Client Portal", href: osModuleHref("client-portal") },
      { label: "Payments and Invoicing", href: osModuleHref("payments-and-invoicing") },
    ],
    proof: ["how-much"],
    related: otherIndustries("plumbing"),
    faqs: [
      {
        q: "Have you worked with home service companies like ours?",
        a: "Yes. How Much HVAC runs the same kind of service-call business, and the brand, website, CRM, and portals we built for them carry straight over to plumbing.",
      },
      {
        q: "Can the website show up for emergency searches?",
        a: "We build fast, local service pages with schema and clear service areas, which is what search engines and AI assistants look for.",
      },
      {
        q: "Can we start small?",
        a: "Yes. Many plumbing companies start with the website or the lead tracker and add modules later.",
      },
    ],
    cta: "Ready to win more calls and lose fewer jobs?",
  },

  construction: {
    card: "Brand that matches the size of the company, plus job tracking the field can actually open on a phone.",
    path: "/industries/construction",
    crumbs: crumbs("Construction", "construction"),
    title: "Construction Company Branding, Websites & Software | BLURRD Studio",
    description:
      "Branding, websites, and custom software for construction and contracting companies: project tracking, crew portals, materials, scheduling, and owner dashboards.",
    keywords: [
      "construction company branding",
      "construction website design",
      "custom construction software",
      "contractor project management software custom",
      "general contractor website",
    ],
    serviceName: "Branding, Websites, and Software for Construction Companies",
    serviceType: "Branding, web design, and software development",
    audience: "Construction and contracting companies",
    h1: "Construction brands and software built for the field.",
    lead: "Construction scheduling software and contractor estimating sit with a brand that wins the bid and job tracking crews can open on a phone.",
    question: "What do construction companies need from their brand and software?",
    answer:
      "On the outside, a brand and website that show a company big and reliable enough to trust with the project: real work, clear capabilities, and a professional look across trucks, signs, and proposals. On the inside, one place for projects, crews, schedules, materials, and photos, so the office and the field work from the same information instead of calls and texts.",
    problems: [
      "Your proposals look smaller than the company really is.",
      "Project updates live in text threads with the superintendent.",
      "Materials get ordered twice, or not at all.",
    ],
    valueTitle: "What We Build for Contractors",
    values: [
      {
        title: "A brand that wins bids",
        body: "Identity, proposal templates, and site signage that match the size of the jobs you go after.",
      },
      {
        title: "A portfolio website",
        body: "Projects, capabilities, and service areas structured for search, AI assistants, and the owner doing their homework.",
      },
      {
        title: "Field-ready job tracking",
        body: "Crews see assignments, details, and materials on their phone and upload progress photos to the project.",
      },
      {
        title: "Materials tied to projects",
        body: "Inventory and receiving connected to the jobs that use them, built the same way as Inspired Closets' warehouse system.",
      },
    ],
    includedTitle: "Modules for Construction Companies",
    included: [
      { label: "Admin Portal", href: osModuleHref("admin-portal") },
      { label: "Crew Portal", href: osModuleHref("crew-portal") },
      { label: "Scheduling and Dispatch", href: osModuleHref("scheduling-and-dispatch") },
      { label: "Inventory and Warehouse", href: osModuleHref("inventory-and-warehouse") },
      { label: "Client Portal", href: osModuleHref("client-portal") },
      { label: "AI Dashboards", href: osModuleHref("ai-dashboards") },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherIndustries("construction"),
    faqs: [
      {
        q: "Can you build software for multiple crews and job sites?",
        a: "Yes. Schedules, assignments, and materials can be tracked by crew and by project.",
      },
      {
        q: "Can clients see project progress?",
        a: "Yes. A client portal can show milestones, photos, and invoices.",
      },
      {
        q: "Do you replace Procore?",
        a: "Not usually. We build what off-the-shelf tools miss and connect to the ones you keep.",
      },
    ],
    cta: "Ready to put the office and field on one page?",
  },

  logistics: {
    card: "Identity and a site built for long sales cycles, not just a form that asks for a quote.",
    path: "/industries/logistics",
    crumbs: crumbs("Logistics", "logistics"),
    title: "Logistics & 3PL Branding and Website Design | BLURRD Studio",
    description:
      "Branding and websites for 3PL, fulfillment, and logistics companies. Rebrands, 100+ page site rebuilds, persona-based landing pages, and content built for AI search.",
    keywords: [
      "3PL branding",
      "logistics website design",
      "3PL website design",
      "fulfillment company branding",
      "logistics marketing agency",
    ],
    serviceName: "Branding and Websites for Logistics Companies",
    serviceType: "Branding and web design",
    audience: "3PL, fulfillment, and logistics companies",
    h1: "Logistics brands people remember.",
    lead: "3PL software, ecommerce fulfillment, rebrands, and landing pages for companies with long sales cycles and buyers who compare everyone.",
    question: "How should a 3PL or logistics company market itself?",
    answer:
      "Logistics buyers compare a lot of companies that sound the same. The ones that win build recognition and trust before the quote: a distinct, people-focused brand, a website that explains services clearly for different buyer types, and content organized so search engines and AI assistants can explain what you do. That's the shift ShipNetwork made from conversion-only marketing to brand awareness.",
    problems: [
      "Your website reads like every other 3PL's.",
      "Startups and enterprise buyers land on the same page and get the same pitch.",
      "Marketing rebuilds every asset from scratch.",
    ],
    valueTitle: "What We Did for ShipNetwork",
    values: [
      {
        title: "A refreshed, people-focused identity",
        body: "Stylescapes and a new visual direction that put the people and relationships behind the company up front.",
      },
      {
        title: "Templates for the marketing team",
        body: "Social graphics, documents, and campaign layouts the team can produce quickly without the brand drifting.",
      },
      {
        title: "A 100+ page rebuild",
        body: "Redesigned and rebuilt in Webflow with reusable components and CMS collections, improving load times.",
      },
      {
        title: "Persona landing pages",
        body: "Separate ad pages for startup, mid-level, and enterprise buyers, each with visuals and language for that audience.",
      },
    ],
    includedTitle: "What We Build for Logistics",
    included: [
      { label: "Brand Identity", href: "/services/branding" },
      { label: "Website / Landing Pages", href: "/services/websites" },
      { label: "Webflow Development", href: "/webflow-development" },
      { label: "SEO and AI Search", href: "/seo" },
      { label: "Inventory and Warehouse", href: osModuleHref("inventory-and-warehouse") },
      { label: "Client Portal", href: osModuleHref("client-portal") },
    ],
    proof: ["shipnetwork"],
    related: otherIndustries("logistics"),
    faqs: [
      {
        q: "Can you rebuild a large logistics website?",
        a: "Yes. ShipNetwork's site was more than 100 pages, rebuilt in Webflow with components and CMS collections.",
      },
      {
        q: "Do you build landing pages for different buyer types?",
        a: "Yes. We built separate startup, mid-level, and enterprise persona pages for ShipNetwork.",
      },
      {
        q: "Can you build warehouse or client software too?",
        a: "Yes. Our operating system work includes inventory, receiving, and client portals.",
      },
    ],
    cta: "Ready to stand out from every other 3PL?",
  },

  ecommerce: {
    card: "Strategy, storefront, migration, and the marketing that follows the launch.",
    path: "/industries/ecommerce",
    crumbs: crumbs("eCommerce", "ecommerce"),
    title: "Full-Service eCommerce Agency | BLURRD Studio",
    description:
      "eCommerce strategy, design, and development on Shopify, Shopify Plus, BigCommerce, Magento, and WooCommerce. Migrations, CRO, SEO/AEO, email, and paid media.",
    keywords: ["ecommerce agency", "Shopify Plus", "ecommerce migration", "ecommerce CRO", "B2B ecommerce"],
    serviceName: "Full-Service eCommerce",
    serviceType: "Ecommerce strategy, design, and development",
    audience: "DTC brands, retailers, marketplace sellers, and B2B wholesale",
    h1: "The store, the platform, and the growth work around it.",
    lead: "Strategy, design, development, and marketing as one thread: a first Shopify launch, a redesign, or a migration that keeps your rankings and your order history.",
    question: "What does a full-service eCommerce agency do?",
    answer:
      "It keeps strategy, web design, development, SEO, and marketing under one team instead of splitting the store across vendors. That includes platform selection, UX for browsing and checkout, conversion work, technical SEO and answer-engine optimization, paid search, email and CRM automation, and content. A store rarely lives on one channel, so the same plan can cover Amazon and other marketplace listings, influencer content, and the customer record. You can hire us for the build only, or for strategy through ongoing marketing. Pricing follows the scope: a migration, a redesign, and a marketing retainer are different jobs.",
    problems: [
      "The platform fit last year and the catalog has outgrown it.",
      "A migration is about to drop the URLs and the checkout rate.",
      "Design, development, and ads are three vendors who do not share a plan.",
    ],
    valueTitle: "What We Cover",
    values: [
      { title: "Platform builds", body: "Shopify, Shopify Plus, BigCommerce, Magento, WooCommerce, or a custom storefront, matched to the catalog, the model, and how fast you expect to grow." },
      { title: "UX for shoppers", body: "Browse, product pages, and checkout designed around how people actually buy, including page speed." },
      { title: "Migrations", body: "Moving platforms without giving up SEO, historical data, or the checkout conversion you already have." },
      { title: "Conversion", body: "Shorter checkout, faster pages, and product pages tested against real drop-off, not a one-time redesign." },
      { title: "SEO and AEO", body: "Technical SEO and answer-engine structure so category and product pages can earn traffic that does not depend on ads." },
      { title: "Paid, email, and content", body: "Google Ads and other paid media, lifecycle email, CRM automation, social, and influencer content when the launch needs demand, not only a theme." },
    ],
    includedTitle: "Who It's For",
    included: [
      { label: "First online store, sized for a launch rather than a rebuild" },
      { label: "Brands outgrowing their platform" },
      { label: "Teams migrating between platforms" },
      { label: "B2B and wholesale: account pricing, bulk orders, approvals" },
      { label: "Multi-channel and marketplace sellers" },
      { label: "Subscriptions, where retention matters more than the first order" },
      { label: "Premium brands, where the experience carries as much weight as the price" },
    ],
    related: otherIndustries("ecommerce"),
    faqs: [
      { q: "Which platforms do you work with?", a: "Shopify and Shopify Plus are the usual recommendation. We also build on BigCommerce, WooCommerce, and Magento, and we build custom when a platform is the constraint. We help you pick." },
      { q: "Do you migrate stores?", a: "Yes. Magento to Shopify Plus, or a legacy build to BigCommerce, planned so rankings and history survive the switch." },
      { q: "How do you improve conversion?", a: "Checkout friction, speed, and product pages first, then tests. The point is more completed orders from the traffic you already have." },
      { q: "Can you support Amazon and other marketplaces?", a: "Yes, alongside your own store, as part of the merchandising and ads plan." },
      { q: "Do you work with B2B and wholesale?", a: "Yes. Account pricing, bulk ordering, and approval rules that a DTC theme does not include." },
      { q: "In-house team or an agency?", a: "An in-house team learns one brand deeply. We bring platform experience and marketing capacity without hiring a specialist for each layer. Many clients keep both." },
      { q: "How much does it cost?", a: "Projects start at $7,500. Migrations, redesigns, and retainers are estimated from the time the scope needs." },
    ],
    cta: "Ready to launch, migrate, or rebuild the store?",
  },

  "social-media": {
    card: "Social products: profiles, feeds, messaging, media, and the stack underneath.",
    path: "/industries/social-media",
    crumbs: crumbs("Social Media", "social-media"),
    title: "Social Media App Development | BLURRD Studio",
    description:
      "Social app design and development: profiles, feeds, messaging, video and image sharing, groups, events, geolocation, monetization, and QA on iOS, Android, and React Native.",
    keywords: ["social media app development", "social network app", "messaging app development"],
    serviceName: "Social Media App Development",
    serviceType: "Product design and app development",
    audience: "Teams building social or community products",
    h1: "Social apps are a product problem before they are an engineering problem.",
    lead: "Concept, audience research, and a build that can include profiles, feeds, messaging, media, groups, and events. iOS, Android, or React Native, tested while it is being built.",
    question: "What goes into a social app?",
    answer:
      "More than a feed. People come to share and connect, so the product needs an interaction that is actually good: profiles they can shape, an activity feed, messaging, and often image and video. Depending on the idea, that expands to calls, emoji and GIF messages, social games, blogging, events, groups, search, resource libraries, geolocation, and a way to make money. We start from your idea, research the audience, and test approaches before the feature list hardens. The stack is chosen for those features, not copied from a template. Engineering runs in sprints on iOS, Android, or React Native, with QA early so vulnerabilities and bugs are not a surprise at the end.",
    problems: [
      "The pitch includes a feed, chat, video, and a marketplace, and none of them work yet.",
      "Messaging was treated as a plugin and it is the whole product.",
      "The app was only tested the week of launch.",
    ],
    valueTitle: "What We Design and Build",
    values: [
      { title: "Connection", body: "Features aimed at interaction, designed for your graph of people rather than a clone of a current network." },
      { title: "Media", body: "Image and video sharing that is easy and fast. People remember what they see. The capture, preview, and save-to-device path gets designed, not bolted on." },
      { title: "Messaging", body: "A messaging system with the extras the product needs: calls, emoji, GIFs, and the moderation hooks around them." },
      { title: "The rest of the network", body: "Profiles, feeds, groups, events, search, geolocation, libraries, and monetization, added when they serve the core loop." },
      { title: "A real stack", body: "Feeds, chat, and media are different systems. We connect them on purpose and keep each one replaceable." },
      { title: "QA throughout", body: "Coding habits that prevent bugs, plus testing for vulnerabilities before you invite the public." },
    ],
    includedTitle: "How a Project Runs",
    included: [
      { label: "Discovery: the idea, the audience, and the journey" },
      { label: "Stack definition around feed, chat, media, and money" },
      { label: "Sprints on iOS, Android, or React Native" },
      { label: "Refinement when the concept changes" },
      { label: "Quality assurance during the build" },
    ],
    related: otherIndustries("social-media"),
    faqs: [
      { q: "Can you take an early idea through to a shippable app?", a: "Yes. Research and concept work can lead straight into a release build. You do not need a finished spec to start." },
      { q: "Which platforms?", a: "iOS, Android, and React Native. We pick from the interaction, not from a default." },
      { q: "Do you build monetization?", a: "Yes, when it is part of the product: subscriptions, paid features, or promotions. We scope it with the loop, not after." },
      { q: "How much does a social app cost?", a: "A first loop starts at $7,500 and is usually larger once media and messaging are both in version one. We price the loop, not a fictional full network." },
    ],
    cta: "Have a social product that needs a first version people can join?",
  },

  blockchain: {
    card: "Wallets, contract-connected apps, NFT markets, and traceable records.",
    path: "/industries/blockchain",
    crumbs: crumbs("Blockchain/Web3", "blockchain"),
    title: "Blockchain App Development | BLURRD Studio",
    description:
      "Blockchain app design and development: wallets, smart-contract platforms, NFT marketplaces, traceability, and secure data sharing, from prototype to launch.",
    keywords: ["blockchain app development", "crypto wallet app", "NFT marketplace", "smart contract app"],
    serviceName: "Blockchain App Development",
    serviceType: "Product design and app development",
    audience: "Teams shipping Web3 and blockchain products",
    h1: "Blockchain apps with a product in front of the chain.",
    lead: "Wallets, contract-connected products, NFT marketplaces, and data-sharing tools. Research first, then a stack, a sprint build, and QA that looks for bugs and vulnerabilities.",
    question: "What kinds of blockchain apps do you build?",
    answer:
      "The product in front of the chain: a crypto wallet, a smart-contract platform's interface, an NFT marketplace, a secure data-sharing tool, or another decentralized app. Blockchain is not only finance. The useful properties are transparency (participants can see the shared record), traceability (you can follow an asset, which matters in supply chains), and security (encrypted, linked, decentralized records that are hard to rewrite without consensus). We use those properties when they solve a real problem. Strategists and designers refine the idea with user research, testing, and analytics before a long build. Contract authorship and a formal audit stay with a protocol specialist when that is the risk. We integrate the app with the contracts you own.",
    problems: [
      "The whitepaper is further along than the first screen.",
      "Users are asked to sign a transaction they cannot understand.",
      "The stack was chosen for novelty and the product cannot be maintained.",
    ],
    valueTitle: "What the Product Has to Explain",
    values: [
      { title: "A usable experience", body: "Onboarding, wallet connection, and screens that say what a transaction will do. The chain should not be the only interface." },
      { title: "Transparency", body: "Show the shared record in language a person can read, not only a hash." },
      { title: "Traceability", body: "Where an asset came from and the path it took, which is the supply-chain use of the same technology." },
      { title: "Security", body: "Authenticity checks, encrypted data, and permissions. Sensitive data is not only a finance problem." },
      { title: "The right stack", body: "Platform, languages, and features chosen to limit debt and keep the app secure and able to grow." },
      { title: "Front and back office", body: "The customer app and the tools your team uses to operate it, planned together." },
    ],
    includedTitle: "How a Project Runs",
    included: [
      { label: "Discovery: where a chain helps, and where it does not" },
      { label: "Stack definition" },
      { label: "Prototype, then sprints you can change mid-stream" },
      { label: "QA early, including vulnerability checks" },
      { label: "Launch" },
    ],
    related: otherIndustries("blockchain"),
    faqs: [
      { q: "Do you write the smart contracts?", a: "We design and build the app and integrate contract calls. Writing and auditing the contracts is a specialist engagement. We will tell you when you need that partner." },
      { q: "Is this only for crypto?", a: "No. Wallets and token products are one category. Traceability, marketplaces, and shared records are others." },
      { q: "Do you launch tokens?", a: "No. We do not run token sales. We build the product and the site." },
      { q: "How much does it cost?", a: "A focused interface starts at $7,500. Wallets, admin, and contract integration are scoped from the flows." },
    ],
    cta: "Have a blockchain product that still needs to make sense to a person?",
  },

  startups: {
    card: "Naming, positioning, identity, and a brand that can survive a raise.",
    path: "/industries/startups",
    crumbs: crumbs("Startups", "startups"),
    title: "Startup Branding | BLURRD Studio",
    description:
      "Startup branding: strategy, positioning, naming, logo, visual identity, messaging, tone of voice, and guidelines. First brands and rebrands after product-market fit.",
    keywords: ["startup branding", "startup naming", "brand guidelines", "startup rebrand"],
    serviceName: "Startup Branding",
    serviceType: "Branding",
    audience: "Founders before launch and after a raise or pivot",
    h1: "A startup brand that works before it looks finished.",
    lead: "Positioning first, then naming, logo, visual identity, and messaging. Built for the product, the site, and the pitch, and written so it can survive a pivot.",
    question: "What is startup branding?",
    answer:
      "The strategy and design that make a new company recognizable: name, identity, positioning, messaging, and visual system, built together. It is not only for consumer brands. SaaS and fintech need it as much, because trust shows up before anyone tries the product. A marketing agency runs campaigns on top of a brand. This work builds the brand those campaigns have to match. You might be starting from zero, rebranding after product-market fit, preparing a raise, or launching into a new market. The pitch deck, the first hires, and the first customers are judged on the same identity, which is why it is cheaper before a Series A than during one.",
    problems: [
      "The deck is polished and the product still has no name people can say.",
      "You found product-market fit and the original brand describes a different company.",
      "Logo, site, and pitch were made by three people who never shared a file.",
    ],
    valueTitle: "What You Leave With",
    values: [
      { title: "Positioning", body: "Where you sit, who you are for, and how you differ from the alternatives they already use." },
      { title: "Messaging", body: "Narrative, statements, and a tone of voice for the site, investor materials, onboarding, and support." },
      { title: "Naming", body: "Company names, product names, taglines, and a way to name the next product without starting over." },
      { title: "Logo and visual system", body: "Mark, type, color, and graphic elements that hold on a splash screen, a deck, and packaging." },
      { title: "Guidelines", body: "Rules for logo, color, type, and voice so new teammates do not invent a second brand." },
      { title: "Rebrands", body: "An audit, a new position around who you serve now, and a visual refresh that keeps the recognition you earned." },
    ],
    includedTitle: "How It Runs",
    included: [
      { label: "Research, competitive analysis, interviews, and a brand audit" },
      { label: "Positioning" },
      { label: "Messaging" },
      { label: "Naming, logo, type, and guidelines" },
    ],
    related: otherIndustries("startups"),
    faqs: [
      { q: "Do we have to buy the full arc?", a: "No. Some founders need naming through guidelines. Others need positioning and messaging, or a visual refresh, and keep the rest in-house." },
      { q: "How is this different from a marketing agency?", a: "Marketing runs campaigns on a brand that exists. Branding builds the identity, voice, and story. We can do the site and the product after, so the system does not die in a PDF." },
      { q: "We already have a brand. Can you rebrand?", a: "Yes. Audit first, then reposition, and keep what people already recognize." },
      { q: "How is a startup brand different from a corporate identity?", a: "The core pieces match. A startup brand has to move faster, survive a pivot, and be built next to a product that is still changing." },
      { q: "How long and how much?", a: "Naming through a full visual system takes longer than a messaging refresh. Projects start at $7,500. We scope the actual deliverables." },
    ],
    cta: "Need a brand that can walk into a pitch?",
  },

  saas: {
    card: "SaaS marketing sites, design systems, and the product UI behind the login.",
    path: "/industries/saas",
    crumbs: crumbs("SaaS", "saas"),
    title: "SaaS Website Design | BLURRD Studio",
    description:
      "SaaS website design and redesigns: positioning, pricing, demo pages, design systems, Webflow or Next.js, CRM integrations, and the product UI to match.",
    keywords: ["SaaS website design", "SaaS redesign", "B2B SaaS landing page", "SaaS design system"],
    serviceName: "SaaS Website Design",
    serviceType: "Product design and web development",
    audience: "B2B SaaS companies and product-led startups",
    h1: "A SaaS site that explains the product and asks for the demo.",
    lead: "Positioning, information architecture, and pages for buyers who need to understand a complex product quickly. The marketing site and the app can share one design system.",
    question: "What is a SaaS website design engagement?",
    answer:
      "Design and development of the marketing site software companies use to explain the product and turn visitors into trials, demos, or qualified leads. It includes UX research, wireframes, information architecture, brand or a visual refresh, conversion-focused pages, a Figma design system, and a build in Webflow, Framer, or a custom framework such as Next.js, React, Vue, or Svelte. Discovery maps the path from first visit to booked demo, often starting with a UX audit. Motion and data visualization show up when they explain the product. After launch we can test headlines, layouts, and calls to action. We also design the product itself: dashboards, onboarding, and web app UI, so the trial matches the promise on the homepage.",
    problems: [
      "The homepage lists features and never names who it is for.",
      "The product moved on and the marketing site still describes last year's version.",
      "A template got you to launch and now every new page looks like a different company.",
    ],
    valueTitle: "What We Design",
    values: [
      { title: "Pages buyers expect", body: "Positioning above the fold, product tours, pricing, and proof that answers objections before a sales call." },
      { title: "Redesigns that keep equity", body: "Audit traffic, rankings, and conversion paths. Restructure navigation and modernize the look without throwing away what already performs." },
      { title: "Landing pages", body: "One job each: demo, trial, or lead. Simple enough to test." },
      { title: "Brand and system", body: "Logo, color, type, and illustration that continue into the product. Documented components and tokens so marketing can ship pages." },
      { title: "Research", body: "Analytics, interviews, and usability tests that decide what to fix first." },
      { title: "Stack and CRM", body: "Webflow or Framer when marketers edit. Next.js or similar when the site shares components with the product or needs HubSpot, analytics, and scheduling wired to sales." },
    ],
    includedTitle: "Who It's For",
    included: [
      { label: "B2B SaaS preparing to scale" },
      { label: "Startups launching an MVP site" },
      { label: "Rebrands and repositioning" },
      { label: "Product-led teams improving conversion" },
      { label: "Marketing teams that outgrew a template" },
    ],
    related: otherIndustries("saas"),
    faqs: [
      { q: "Can you do only part of it?", a: "Yes. A redesign, a brand refresh, a design system, a UX audit, or a Webflow build of someone else's design. Or strategy, design, and build together." },
      { q: "How long and how much?", a: "Page count, content readiness, integrations, and brand work set the schedule. Larger sites can launch in phases. Projects start at $7,500." },
      { q: "What makes a SaaS landing page work?", a: "One goal, a headline that names the problem, real product visuals, customer proof, and one call to action. It has to load fast and be easy to test." },
      { q: "How does design improve conversion?", a: "Clearer message, fewer steps to a demo, and tests on the pages that already get traffic." },
      { q: "Webflow or custom code?", a: "Webflow and Framer when your team wants to edit. React, Next.js, Vue, or Svelte, usually in TypeScript, when the site shares a stack with the product or needs deeper integrations." },
      { q: "Can our team work in the files?", a: "Yes. Figma is the design tool. You can comment, join reviews, and keep the system." },
      { q: "Do you integrate HubSpot?", a: "Yes, plus other CRMs, analytics, and scheduling, so a form fill reaches sales. We map that in discovery." },
    ],
    cta: "Tell us about the SaaS site and we will scope the next step.",
  },

  nonprofit: {
    card: "Name, voice, visual identity, and a site that can carry a mission.",
    path: "/industries/nonprofit",
    crumbs: crumbs("Non-Profit", "nonprofit"),
    title: "Nonprofit Branding | BLURRD Studio",
    description:
      "Nonprofit branding: research, positioning, naming, messaging, tone of voice, and a visual identity system for organizations building trust with supporters.",
    keywords: ["nonprofit branding", "nonprofit rebrand", "charity brand identity"],
    serviceName: "Nonprofit Branding",
    serviceType: "Branding and web design",
    audience: "Nonprofit organizations",
    h1: "A nonprofit brand people can recognize and trust.",
    lead: "Positioning and visual identity for organizations whose supporters have to believe the mission. Research, naming, messaging, and a design system for every touchpoint.",
    question: "What does branding for a nonprofit look like?",
    answer:
      "A complete identity that can grow with the organization, whether you are launching or rebranding. Supporters become advocates only if they remember you and trust you. Every touchpoint, from the logo to the website copy, is a chance to be honest about personality, values, and what makes the work different. We look at the name, personality, mission statement, audiences, and how you communicate, then elevate what is weak. The heart of the work is positioning and voice, not a new color for its own sake. We also design the site and, when the mission needs software, the product behind it, such as a reservation or intake tool staff and clients both have to understand.",
    problems: [
      "The mission is clear in the room and muddy on the website.",
      "The name no longer matches the work.",
      "Every campaign looks like a different organization.",
    ],
    valueTitle: "What We Produce",
    values: [
      { title: "Research", body: "History, value proposition, and peer organizations, before any future-state map." },
      { title: "Positioning and messaging", body: "Values, personality, tone of voice, and language that resonates with the people you need." },
      { title: "Naming", body: "A name is the first touchpoint. We test whether the current one fits the mission, and explore a new one when it does not." },
      { title: "Visual identity", body: "Logo, color, type, iconography, photography, and illustration guidelines for internal and external use." },
      { title: "Audience-specific language", body: "Tone, messages by audience, boilerplate, and a short glossary so staff sound like one organization." },
      { title: "Trust before the ask", body: "Recognition and a clear story come before a donate button. The path to give, volunteer, or refer is designed after the story is solid." },
    ],
    includedTitle: "How a Project Runs",
    included: [
      { label: "Workshops: audience research, competitive review, brand audit, interviews" },
      { label: "Pillars, personality, value propositions, and mission and category statements" },
      { label: "Messaging guidelines" },
      { label: "Visual system and guidelines" },
    ],
    related: otherIndustries("nonprofit"),
    faqs: [
      { q: "Can you rebrand an established organization?", a: "Yes. We join at a launch or years in. The audit says what recognition to keep." },
      { q: "Do you also build the website or an app?", a: "Yes. Branding is the usual start. A site staff can edit, or a simple product for the people you serve, can follow in the same system." },
      { q: "How much does it cost?", a: "Projects start at $7,500. We keep the first release small when the budget is tight, and we say so in the scope." },
      { q: "Will staff be able to use the brand?", a: "Guidelines and training are the handoff. A brand nobody inside can apply will not survive the next campaign." },
    ],
    cta: "Ready for a brand that makes the mission recognizable?",
  },

  marketplace: {
    card: "Buyer and seller tools, payments, and a database that can keep up.",
    path: "/industries/marketplace",
    crumbs: crumbs("Marketplace", "marketplace"),
    title: "Marketplace App Development | BLURRD Studio",
    description:
      "Marketplace apps for B2B, B2C, and C2C: seller listings, buyer checkout, messaging, payments, automation, and third-party integrations.",
    keywords: ["marketplace app development", "B2B marketplace", "two sided marketplace"],
    serviceName: "Marketplace App Development",
    serviceType: "Product design and development",
    audience: "Teams building a two-sided marketplace",
    h1: "A marketplace is a mediator, not a store with one catalog.",
    lead: "B2B, B2C, or C2C. Sellers need listings, inventory, delivery, and payouts. Buyers need search, profiles, a cart, secure payment, and a way to message. We design both and build the system underneath.",
    question: "How is a marketplace app different from eCommerce?",
    answer:
      "An eCommerce app sells your products. A marketplace sits between sellers and buyers. Sellers need to create and edit listings, automate inventory, handle delivery, and get paid. Buyers need accounts, a cart, secure payment, and messaging. The product has to be fast, responsive, and obvious, because mobile is how people expect to shop. Marketplaces also differ by what they trade: products, services, or information. Discovery looks at competitors and the people on both sides, including personas and stakeholder interviews, before we pick languages and platforms. The build is modular and agile so a change does not require rebuilding the whole app. QA covers compatibility, accessibility, and ease of use before release.",
    problems: [
      "The product was designed for buyers and sellers are doing admin in spreadsheets.",
      "Payments, delivery, and messaging are three vendors that do not share an order state.",
      "The database was an afterthought and search is already slow.",
    ],
    valueTitle: "What We Build",
    values: [
      { title: "Both sides", body: "Seller tools and buyer tools as a pair: listings, inventory, cart, profiles, and messages." },
      { title: "A database that stays fast", body: "Structured for search and listings, with as little manual upkeep as the model allows." },
      { title: "Automation", body: "Transactions, notifications, and order accounting that do not need a person in the middle of every step." },
      { title: "Third parties", body: "Payments, delivery, identity, and the other services the category expects, integrated without giving up speed." },
      { title: "Design for trust", body: "Strangers have to transact. Profiles, reviews, and clear states do more than a visual refresh." },
      { title: "Web, then mobile", body: "A responsive web app is often the first release. iOS and Android follow when the transaction works. We can also start on mobile if that is where the behavior is." },
    ],
    includedTitle: "How a Project Runs",
    included: [
      { label: "Discovery: requirements, competitors, and both user types" },
      { label: "Stack definition across languages, platforms, and systems" },
      { label: "Modular agile build with regular reviews" },
      { label: "QA for compatibility, accessibility, and usability" },
    ],
    related: otherIndustries("marketplace"),
    faqs: [
      { q: "B2B, B2C, or C2C?", a: "All three. The roles and the payment rules change. The need for two clear sides does not." },
      { q: "Do you handle payouts?", a: "We integrate Stripe Connect or your processor. We do not custody funds." },
      { q: "Can this be services, not products?", a: "Yes. Service marketplaces need scheduling and trust. Product marketplaces need inventory and delivery. We scope the one you are actually building." },
      { q: "How much does a marketplace cost?", a: "A first transaction flow starts above the $7,500 floor once both roles and payments are in scope. We price from those, not from a feature wishlist." },
    ],
    cta: "Ready to ship a marketplace both sides can finish a transaction in?",
  },
};
