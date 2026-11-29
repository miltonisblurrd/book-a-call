import type { LandingPage } from "@/data/landing-types";
import { osModuleHref } from "@/data/operating-systems";

export const INDUSTRY_SLUGS = ["closets", "hvac", "plumbing", "construction", "logistics"] as const;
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
    lead: "Designers, installers, and the warehouse on one system: leads, projects, schedules, materials, and payments.",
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
    lead: "From the van wrap to the quote form to the job record, one team builds what customers see and what your techs use.",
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
    lead: "A brand and website that win the emergency call, and a system that gets the right tech there with the right information.",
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
    lead: "A brand that wins the bid, a website that shows the work, and job tracking your crews can open on a phone.",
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
    lead: "Rebrands, websites, and landing pages for 3PL and fulfillment companies with long sales cycles and buyers who compare everyone.",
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
};
