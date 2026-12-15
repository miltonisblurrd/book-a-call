import type { LandingPage } from "@/data/landing-types";

const OS_PATH = "/services/operating-systems";

export const OS_MODULE_LINKS = [
  { slug: "web-and-mobile-apps", label: "Web or Mobile Apps" },
  { slug: "custom-crm", label: "Custom CRM" },
  { slug: "admin-portal", label: "Admin Portal" },
  { slug: "client-portal", label: "Client Portal" },
  { slug: "crew-portal", label: "Crew Portal" },
  { slug: "ai-dashboards", label: "AI Dashboards" },
  { slug: "lead-tracking", label: "Lead Tracking" },
  { slug: "scheduling-and-dispatch", label: "Scheduling and Dispatch" },
  { slug: "inventory-and-warehouse", label: "Inventory and Warehouse" },
  { slug: "payments-and-invoicing", label: "Payments and Invoicing" },
] as const;

export type OsModuleSlug = (typeof OS_MODULE_LINKS)[number]["slug"];

export const osModuleHref = (slug: OsModuleSlug) => `${OS_PATH}/${slug}`;

const allModules = OS_MODULE_LINKS.map((m) => ({ label: m.label, href: osModuleHref(m.slug) }));

const otherModules = (slug: OsModuleSlug) => ({
  title: "Connects With",
  items: allModules.filter((m) => m.href !== osModuleHref(slug)),
});

const crumbsFor = (name: string, slug: OsModuleSlug) => [
  { name: "Services", path: "/services" },
  { name: "Operating Systems", path: OS_PATH },
  { name, path: osModuleHref(slug) },
];

export const OPERATING_SYSTEMS_HUB: LandingPage = {
  path: OS_PATH,
  crumbs: [
    { name: "Services", path: "/services" },
    { name: "Operating Systems", path: OS_PATH },
  ],
  title: "Custom Operating Systems for Service Businesses | BLURRD Studio",
  description:
    "Custom business software for field service companies: CRM, admin, client, and crew portals, scheduling, inventory, payments, and AI dashboards in one connected system.",
  keywords: [
    "custom business operating system",
    "custom software for service businesses",
    "field service management software custom",
    "custom CRM development",
    "replace spreadsheets with software",
    "internal tools development",
  ],
  serviceName: "Custom Operating Systems",
  serviceType: "Custom software development",
  audience: "Owners of field service, construction, and logistics companies",
  h1: "The software your office and crew run on.",
  lead: "One connected system for leads, jobs, schedules, inventory, and payments, built around how your business actually works.",
  question: "What is a business operating system?",
  answer:
    "A business operating system is custom software that replaces the spreadsheets, whiteboards, group texts, and disconnected apps a company uses to run its day. Leads, customers, jobs, schedules, inventory, payments, and reporting live in one place, and every person (owner, office, designer, installer, customer) gets a view built for their job. Because everything shares the same records, a change in one place shows up everywhere it matters.",
  problems: [
    "One person keeps the master spreadsheet, and the business stops when they're out.",
    "The schedule lives on a whiteboard, and crews find out about changes by text.",
    "You pay for five apps that don't talk to each other, and someone re-types data between them.",
    "You're spending on ads, but you can't say which ones turned into paid jobs.",
    "Nobody knows what's in the warehouse until someone walks out and counts.",
  ],
  valueTitle: "Why Custom Instead of Off the Shelf",
  values: [
    {
      title: "Built around your workflow",
      body: "Off-the-shelf tools make you change how you work to fit their screens. We map how leads, jobs, and materials actually move through your company, then build the software around that.",
    },
    {
      title: "One record, shared everywhere",
      body: "When a schedule changes, the crew sees it. When materials are received, inventory updates. When a customer pays, the job record shows it. No re-typing between apps.",
    },
    {
      title: "Each role gets its own view",
      body: "Owners see the business. Designers see their leads and appointments. Installers see today's jobs on their phone. Customers see their appointment and invoice. Nobody digs through screens they don't need.",
    },
    {
      title: "You own it",
      body: "No per-seat fees that grow with your headcount. The code, the data, and the hosting are yours, built on Next.js, TypeScript, and Supabase by senior developers.",
    },
  ],
  includedTitle: "Modules We Build",
  included: allModules,
  proof: ["inspired-closets", "how-much"],
  faqs: [
    {
      q: "Where does an operating system project start?",
      a: "With a paid Operations Walkthrough, $1,500 to $2,500 depending on company size. Over about a week, we map how a job moves through your business, and you keep a written plan: what to build first, what it fixes, the timeline, and the price. The full fee is credited toward your build.",
    },
    {
      q: "How much does a custom operating system cost?",
      a: "Projects start at $7,500. Most operating systems are built in phases: we start with the module that removes the most daily pain (usually the CRM, scheduling, or the crew portal) and add modules from there. We scope every phase on a call before any work starts.",
    },
    {
      q: "How long does it take to build?",
      a: "A first module is usually live in weeks, not months. Inspired Closets went from a single dashboard request to a connected platform used by 19 team members, built in phases while the business kept running.",
    },
    {
      q: "Do we have to replace all our current software at once?",
      a: "No. We can connect to tools you keep (QuickBooks, Stripe, Meta Ads, a franchise CRM) and replace the rest one piece at a time.",
    },
    {
      q: "Who owns the software and the data?",
      a: "You do. The code lives in your repository, the database is yours, and there are no per-user license fees.",
    },
    {
      q: "Will our crew actually use it?",
      a: "That's the point of building it around them. Crew screens are phone-first and show only what they need for the job in front of them: the address, the schedule, the materials, and where to upload photos.",
    },
  ],
  cta: "Ready to get off the spreadsheet?",
};

export const OS_MODULES: Record<OsModuleSlug, LandingPage> = {
  "web-and-mobile-apps": {
    path: osModuleHref("web-and-mobile-apps"),
    crumbs: crumbsFor("Web or Mobile Apps", "web-and-mobile-apps"),
    title: "Custom Web & Mobile App Development for Service Businesses | BLURRD",
    description:
      "Custom web and mobile apps for field service, construction, and logistics companies. Designed in Figma, built in Next.js and TypeScript by senior developers.",
    keywords: [
      "custom web app development",
      "custom mobile app for field service",
      "business app development",
      "Next.js app development",
      "field crew mobile app",
    ],
    serviceName: "Web and Mobile App Development",
    serviceType: "Application development",
    audience: "Field service, construction, and logistics businesses",
    h1: "Web and mobile apps your team will actually open.",
    lead: "Custom apps for the office, the field, and your customers, designed for the people using them and built by senior developers.",
    question: "Do we need a web app or a mobile app?",
    answer:
      "Most service businesses need a web app that works great on a phone. One codebase runs on desktop for the office and on mobile for crews and customers, with no app store approval and no separate iPhone and Android builds. We recommend a native mobile app only when you need things like offline mode in dead zones or deep device features, and we'll tell you on the first call which one fits.",
    problems: [
      "Your team uses a consumer app for something it was never built to do.",
      "You've been quoted six figures and a year by a dev shop for an app you're not sure you need.",
      "The last app you paid for looked fine in the demo, and nobody used it after launch.",
    ],
    valueTitle: "How We Build Apps",
    values: [
      {
        title: "Research first",
        body: "We sit with the people who will use the app, map their day, and design the flows before writing code. That's how features end up where people expect them.",
      },
      {
        title: "Pixel-perfect in Figma",
        body: "You see and click through the screens before development starts, so changes cost minutes instead of weeks.",
      },
      {
        title: "Production code, not prototypes",
        body: "Next.js, React, TypeScript, and Supabase, hosted on Vercel. Written by senior developers, reviewed, and built to keep growing.",
      },
      {
        title: "Phone-first for the field",
        body: "Big tap targets, fast loads on a weak signal, and only the information the person needs right now.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "User research and workflow mapping" },
      { label: "Figma designs and clickable prototype" },
      { label: "Web app that works on any phone" },
      { label: "Logins and role-based access" },
      { label: "Connections to Stripe, QuickBooks, and more" },
      { label: "Hosting, launch, and handoff" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("web-and-mobile-apps"),
    faqs: [
      {
        q: "How much does a custom app cost?",
        a: "Projects start at $7,500. The price depends on how many roles, screens, and connections the app needs. We scope it on a call and break bigger apps into phases.",
      },
      {
        q: "Can you build an iPhone and Android app?",
        a: "Yes, when it's the right call. For most service businesses, a mobile-friendly web app covers office, crew, and customers from one codebase and costs less to maintain.",
      },
      {
        q: "What tech stack do you use?",
        a: "Next.js, React, TypeScript, Supabase, and Vercel for most apps, with Stripe and QuickBooks for payments and accounting.",
      },
      {
        q: "Can you take over an app someone else started?",
        a: "Yes. We'll review the code first and tell you plainly whether it's worth finishing or faster to rebuild.",
      },
    ],
    cta: "Have an app idea for your business?",
  },

  "custom-crm": {
    path: osModuleHref("custom-crm"),
    crumbs: crumbsFor("Custom CRM", "custom-crm"),
    title: "Custom CRM Development for Service Businesses | BLURRD Studio",
    description:
      "A custom CRM built around how your service business sells and delivers work. Leads, customers, projects, and history in one place, connected to scheduling and payments.",
    keywords: [
      "custom CRM development",
      "CRM for field service business",
      "CRM for HVAC company",
      "CRM for closet company",
      "build a custom CRM",
      "replace spreadsheet with CRM",
    ],
    serviceName: "Custom CRM Development",
    serviceType: "CRM development",
    audience: "Field service, construction, and logistics businesses",
    h1: "A CRM built around how your business sells.",
    lead: "A CRM for a service business: every lead, customer, and project in one place, connected to the schedule, the crew, and the invoice.",
    question: "When does a service business need a custom CRM?",
    answer:
      "When the CRM stops at the sale. Off-the-shelf CRMs are built for sales teams, so they track the lead and then lose the thread once the job starts. A custom CRM for a service business follows the customer from first inquiry to scheduled visit, install, payment, and the next service call, with the same record shared by the office, the field, and the customer portal.",
    problems: [
      "Project details live in a spreadsheet only one person really understands.",
      "Your CRM has 40 fields you don't use and is missing the three you need.",
      "Leads go cold because nobody saw them come in after hours.",
      "You can't pull up a customer's full history without checking three apps.",
    ],
    valueTitle: "What Changes With a Custom CRM",
    values: [
      {
        title: "Faster follow-up",
        body: "Automated replies go out when a lead comes in, and the lead lands in front of the right person. How Much HVAC uses this to respond to inquiries faster without handling every message by hand.",
      },
      {
        title: "The whole job, not just the sale",
        body: "Leads connect to the services requested, appointments, jobs, payments, and photos, so the customer record tells the full story.",
      },
      {
        title: "Your pipeline, your stages",
        body: "Stages, fields, and reports match how your company actually sells, whether that's a design consult, an estimate, or a service call.",
      },
      {
        title: "Off the spreadsheet",
        body: "At Inspired Closets, the CRM replaced a manually maintained Excel file that one person understood, so the whole team could finally see the same information.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Lead capture from your website and ads" },
      { label: "Automated replies and follow-ups" },
      { label: "Customer and project records" },
      { label: "Custom pipeline stages" },
      { label: "Notes, files, and photo history" },
      { label: "Import from your spreadsheet or old CRM" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("custom-crm"),
    faqs: [
      {
        q: "Why not just use HubSpot, Salesforce, or Jobber?",
        a: "If one of them fits your workflow, use it. We build custom when owners are paying for tools that don't fit, re-typing data between apps, or still running the real business from a spreadsheet next to the CRM.",
      },
      {
        q: "Can you move our data from a spreadsheet or old CRM?",
        a: "Yes. We import your existing customers, leads, and projects so the team starts with full history on day one.",
      },
      {
        q: "Can the CRM work alongside a franchise CRM we're required to use?",
        a: "Yes. At Inspired Closets, designers work from a focused portal while the franchise system stays in place.",
      },
      {
        q: "How much does a custom CRM cost?",
        a: "Projects start at $7,500. The CRM is often the first module of an operating system, and other modules connect to it later.",
      },
    ],
    cta: "Ready for a CRM that fits?",
  },

  "admin-portal": {
    path: osModuleHref("admin-portal"),
    crumbs: crumbsFor("Admin Portal", "admin-portal"),
    title: "Custom Admin Portal & Owner Dashboard Development | BLURRD Studio",
    description:
      "A custom admin portal for owners and managers of service businesses. See leads, jobs, schedules, crew performance, inventory, and revenue in one screen.",
    keywords: [
      "custom admin portal",
      "owner dashboard for service business",
      "business management dashboard",
      "internal admin panel development",
      "operations dashboard",
    ],
    serviceName: "Admin Portal Development",
    serviceType: "Internal tools development",
    audience: "Owners and general managers of service businesses",
    h1: "See the whole business from one screen.",
    lead: "An admin portal for owners and managers: leads, jobs, schedules, crews, inventory, and revenue without chasing anyone for an update.",
    question: "What is an admin portal?",
    answer:
      "An admin portal is the management side of your operating system. It's where the owner and office see and control everything: incoming leads, active jobs, the schedule, crew assignments and performance, inventory, payments, and reports. Instead of asking people for updates, managers open one screen that already has them.",
    problems: [
      "You find out how the week went by asking three people.",
      "Checking on a job means texting the installer.",
      "Reports take a day to put together, and they're out of date when they're done.",
    ],
    valueTitle: "What Owners Get",
    values: [
      {
        title: "Live view of operations",
        body: "Leads, jobs in progress, today's schedule, and outstanding balances on one dashboard.",
      },
      {
        title: "Crew accountability",
        body: "At Inspired Closets, management can see what installers are working on, review their work with a grading system, and check vehicle care and photo uploads.",
      },
      {
        title: "Control over who sees what",
        body: "Role-based access so the office manager, designers, and installers each see the right information and nothing more.",
      },
      {
        title: "Built on the same data",
        body: "The admin portal reads from the same records your crew and customers update, so the numbers are always current.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Owner and manager dashboards" },
      { label: "Job and project management" },
      { label: "Crew and designer oversight" },
      { label: "User roles and permissions" },
      { label: "Payments and balances view" },
      { label: "Exportable reports" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("admin-portal"),
    faqs: [
      {
        q: "Is the admin portal a separate product?",
        a: "It's one part of your operating system. It shares data with the CRM, crew portal, client portal, scheduling, and payments.",
      },
      {
        q: "Can different managers see different things?",
        a: "Yes. We set up roles so each person sees what their job needs.",
      },
      {
        q: "Does it work on a phone?",
        a: "Yes. Owners check it from the truck as often as from a desk, so we design for both.",
      },
    ],
    cta: "Want the whole business on one screen?",
  },

  "client-portal": {
    path: osModuleHref("client-portal"),
    crumbs: crumbsFor("Client Portal", "client-portal"),
    title: "Custom Client Portal for Service Businesses | BLURRD Studio",
    description:
      "A branded client portal where customers book, track appointments, follow job progress, pay invoices, and see service history, without calling the office.",
    keywords: [
      "client portal for service business",
      "customer portal development",
      "HVAC customer portal",
      "contractor client portal",
      "customer self-service portal",
    ],
    serviceName: "Client Portal Development",
    serviceType: "Customer portal development",
    audience: "Field service and home service businesses",
    h1: "Give customers answers before they call.",
    lead: "A branded portal where customers see appointments, track their job, pay invoices, and pull up past work.",
    question: "What does a client portal do for a service business?",
    answer:
      "A client portal gives each customer a login where they can see upcoming appointments, follow the progress of their job, message the business, pay through Stripe, download receipts, and review past work. It cuts down on 'just checking in' calls, makes the company look more established, and keeps the relationship going after the job is done.",
    problems: [
      "Your office spends hours answering 'when is the tech coming?'",
      "Customers lose their invoice and call to ask for it again.",
      "Once the job is done, the customer forgets who did it.",
    ],
    valueTitle: "What Customers Get",
    values: [
      {
        title: "Their whole service journey",
        body: "At How Much HVAC, customers follow everything from the first appointment to install on one dashboard.",
      },
      {
        title: "Pay online, find receipts",
        body: "Stripe payments and receipts in the portal, with QuickBooks connected on the back end.",
      },
      {
        title: "Service history that sticks",
        body: "Past jobs, photos, and notes stay in the customer's account, which helps retention and makes the next service call easier.",
      },
      {
        title: "Fewer calls to the office",
        body: "When customers can see the answer, they stop calling to ask for it.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Customer accounts and login" },
      { label: "Appointment and job tracking" },
      { label: "Messages with your office" },
      { label: "Online payments with Stripe" },
      { label: "Receipts and invoices" },
      { label: "Service history and photos" },
    ],
    proof: ["how-much"],
    related: otherModules("client-portal"),
    faqs: [
      {
        q: "Will customers actually log in?",
        a: "They do when it's the fastest way to get an answer. We keep it simple: one login, a clear dashboard, and the next step front and center.",
      },
      {
        q: "Can it be branded as our company?",
        a: "Yes. The portal uses your brand and lives on your domain.",
      },
      {
        q: "Can customers pay through the portal?",
        a: "Yes, through Stripe, and payments sync to the job record and QuickBooks.",
      },
    ],
    cta: "Ready for fewer 'just checking' calls?",
  },

  "crew-portal": {
    path: osModuleHref("crew-portal"),
    crumbs: crumbsFor("Crew Portal", "crew-portal"),
    title: "Crew & Installer Portal App for Field Teams | BLURRD Studio",
    description:
      "A phone-first crew portal for installers and techs: schedule, job details, addresses, material lists, notes, and before-and-after photos. Replace paper packets and whiteboards.",
    keywords: [
      "installer portal app",
      "field crew app",
      "technician app for service business",
      "replace paper job packets",
      "field service mobile app custom",
    ],
    serviceName: "Crew Portal Development",
    serviceType: "Field workforce software",
    audience: "Installers, technicians, and field crews",
    h1: "Everything the crew needs, on their phone.",
    lead: "Today's jobs, addresses, materials, and notes in one place. No printed packets, no whiteboard photos.",
    question: "What is a crew portal?",
    answer:
      "A crew portal is the field side of your operating system. Installers and techs log in on their phone to see their schedule, job details, material lists, and customer notes, then upload photos and notes from the job site. Everything they add saves to the job record, so the office never has to chase them for it.",
    problems: [
      "Installers carry printed job packets and paper material lists.",
      "The schedule is a whiteboard, and changes go out as a photo in a group text.",
      "Before-and-after photos live on someone's camera roll.",
    ],
    valueTitle: "What Changes in the Field",
    values: [
      {
        title: "No more paper",
        body: "At Inspired Closets, the installer portal replaced printed job packets, paper material lists, and whiteboard schedules.",
      },
      {
        title: "Schedule changes reach the crew",
        body: "When the office moves a job, the crew sees it on their phone instead of finding out at the wrong address.",
      },
      {
        title: "Job documentation without chasing",
        body: "At How Much HVAC, installers record notes and upload before-and-after photos right into the job record.",
      },
      {
        title: "Accountability built in",
        body: "Management can see job progress, photo uploads, and quality grades without calling anyone.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Daily schedule and assignments" },
      { label: "Job details and addresses" },
      { label: "Material and cut lists" },
      { label: "Notes and photo uploads" },
      { label: "Vehicle and checklist tracking" },
      { label: "Manager view of crew activity" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("crew-portal"),
    faqs: [
      {
        q: "Do installers need to download an app?",
        a: "No. The crew portal runs in the phone's browser and can be saved to the home screen like an app.",
      },
      {
        q: "What if my crew isn't tech-savvy?",
        a: "We design for that. Big buttons, few screens, and only what they need for the job in front of them.",
      },
      {
        q: "Can the office see what the crew uploads?",
        a: "Yes. Notes and photos save straight to the job record the office and owner already use.",
      },
    ],
    cta: "Ready to retire the whiteboard?",
  },

  "ai-dashboards": {
    path: osModuleHref("ai-dashboards"),
    crumbs: crumbsFor("AI Dashboards", "ai-dashboards"),
    title: "AI Dashboards for Service Business Owners | BLURRD Studio",
    description:
      "AI dashboards that answer plain questions about your business using your own data: lead sources, job status, ad performance, and inventory. Read-only, with humans in control.",
    keywords: [
      "AI dashboard for small business",
      "AI business insights",
      "AI analytics for service business",
      "KPI dashboard custom",
      "AI ad performance analysis",
    ],
    serviceName: "AI Dashboard Development",
    serviceType: "Business intelligence software",
    audience: "Owners and managers of service businesses",
    h1: "Ask your business a question. Get a straight answer.",
    lead: "A custom dashboard and AI insights built on your own leads, jobs, ads, and inventory, so decisions come from data instead of guesswork.",
    question: "What makes an AI dashboard useful?",
    answer:
      "The data underneath it. An AI dashboard can only explain what it can see, so the real work is connecting leads, jobs, schedules, inventory, payments, and ad spend first. That's why Inspired Closets asked for an AI dashboard and we built the operating system underneath it. Once the data is connected, AI can explain performance, spot patterns, and suggest next steps, while people stay in control of the decisions.",
    problems: [
      "You have data in six places and no time to put it together.",
      "You pay for ads but can't tell which services or cities are paying off.",
      "You've tried an AI tool, and it gave confident answers about data it couldn't see.",
    ],
    valueTitle: "How We Make AI Useful",
    values: [
      {
        title: "Connected data first",
        body: "AI works with a full view of the business only when leads, jobs, and payments live in one system. We build that first.",
      },
      {
        title: "Read-only where it matters",
        body: "At Inspired Closets, the Meta Ads integration is read-only. AI explains performance and suggests changes, and a person makes them.",
      },
      {
        title: "Plain-language answers",
        body: "Which lead sources close, where jobs stall, which services are getting the most interest, and what's running low.",
      },
      {
        title: "Ad insights from real leads",
        body: "How Much HVAC's ad insights show which services and cities leads are coming from, so the owner knows where to spend next.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Owner and GM KPI dashboards" },
      { label: "Meta Ads reporting and insights" },
      { label: "Lead source and service analysis" },
      { label: "AI summaries and recommendations" },
      { label: "Inventory and job status insights" },
      { label: "Human approval on every change" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("ai-dashboards"),
    faqs: [
      {
        q: "Can AI make changes to our ads or data?",
        a: "Only if you want it to. We default to read-only. AI explains and recommends, and people approve changes.",
      },
      {
        q: "Which AI models do you use?",
        a: "We build with Claude and OpenAI models, picked per task, and keep your business data inside your own system.",
      },
      {
        q: "We just want a dashboard. Do we need the whole system?",
        a: "Not always. If your data already lives somewhere clean, we can build the dashboard on top. If it lives in spreadsheets, we'll show you what has to be connected first.",
      },
    ],
    cta: "Want answers instead of reports?",
  },

  "lead-tracking": {
    path: osModuleHref("lead-tracking"),
    crumbs: crumbsFor("Lead Tracking", "lead-tracking"),
    title: "Lead Tracking Software for Service Businesses | BLURRD Studio",
    description:
      "Track every lead from ad click or website form to booked job and paid invoice. See which ads, services, and cities actually bring in revenue.",
    keywords: [
      "lead tracking software",
      "lead tracking for contractors",
      "track leads to revenue",
      "ad attribution for service business",
      "HVAC lead tracking",
    ],
    serviceName: "Lead Tracking System",
    serviceType: "Lead management software",
    audience: "Service businesses that spend on advertising",
    h1: "Know which ads turn into paid jobs.",
    lead: "Lead management software that tracks every lead from the first click or call to the booked job and the paid invoice.",
    question: "What is lead tracking for a service business?",
    answer:
      "Lead tracking connects where a customer came from (an ad, your website, a referral) to what happened next: whether they booked, what service they needed, and whether they paid. When leads, jobs, and payments live in the same system, you can see which campaigns, services, and service areas actually make money, not just which ones get clicks.",
    problems: [
      "Your ad report shows clicks. Your bank account shows something else.",
      "Leads come in through the site, the phone, and Facebook, and nobody tracks them in one place.",
      "You can't tell which services are most in demand this month.",
    ],
    valueTitle: "What You Can See",
    values: [
      {
        title: "Source to revenue",
        body: "Each lead keeps its source as it becomes an appointment, a job, and an invoice.",
      },
      {
        title: "Demand by service and city",
        body: "How Much HVAC analyzes leads to see which services customers are requesting and where, then uses that to plan ads.",
      },
      {
        title: "Faster response",
        body: "New leads trigger automated replies and land in front of the right person right away.",
      },
      {
        title: "Less wasted ad spend",
        body: "When you can see what turns into jobs, you stop paying for what doesn't.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Website and ad lead capture" },
      { label: "Source and campaign tracking" },
      { label: "Automated first replies" },
      { label: "Lead status and pipeline" },
      { label: "Service and city demand reports" },
      { label: "Meta Ads connection" },
    ],
    proof: ["how-much", "inspired-closets"],
    related: otherModules("lead-tracking"),
    faqs: [
      {
        q: "Does lead tracking work with Google and Meta ads?",
        a: "Yes. We capture the source on every website lead and can pull campaign reporting from Meta into the same system.",
      },
      {
        q: "Can phone calls be tracked too?",
        a: "Yes. Calls can be logged as leads with their source so they show up in the same reports.",
      },
      {
        q: "Is this part of the CRM?",
        a: "It plugs into it. Lead tracking feeds the CRM so each customer record keeps where they came from.",
      },
    ],
    cta: "Ready to see what your ads actually earn?",
  },

  "scheduling-and-dispatch": {
    path: osModuleHref("scheduling-and-dispatch"),
    crumbs: crumbsFor("Scheduling and Dispatch", "scheduling-and-dispatch"),
    title: "Custom Scheduling & Dispatch Software for Field Crews | BLURRD Studio",
    description:
      "One schedule for designers, installers, and service calls that updates everyone when it changes. Custom scheduling and dispatch software for field service businesses.",
    keywords: [
      "scheduling and dispatch software",
      "custom scheduling software for contractors",
      "installer scheduling software",
      "field service dispatch",
      "replace whiteboard schedule",
    ],
    serviceName: "Scheduling and Dispatch Software",
    serviceType: "Scheduling software development",
    audience: "Field service and installation businesses",
    h1: "One schedule. Everyone sees the change.",
    lead: "Dispatch software and job scheduling for designers, installers, and service calls, on one calendar the office, the crew, and the customer see at the same time.",
    question: "Why build custom scheduling software?",
    answer:
      "Because your schedule isn't just a calendar. It depends on who's qualified for the job, what materials are ready, where the crew is, and what the customer was promised. Custom scheduling connects all of that to the job record, then pushes changes to the crew portal and the customer portal so nobody works from an old version.",
    problems: [
      "The schedule lives on a whiteboard, and someone takes a photo of it every morning.",
      "A job gets moved, and the installer shows up at the old time anyway.",
      "Designers, installers, and service techs are on three different calendars.",
    ],
    valueTitle: "What Changes",
    values: [
      {
        title: "Off the whiteboard",
        body: "At Inspired Closets, installers used to rely on a whiteboard and photos sent to their phones. Now assignments and changes live in the platform.",
      },
      {
        title: "Updates reach everyone",
        body: "When the office changes a job, the crew portal and customer portal update with it.",
      },
      {
        title: "One central view",
        body: "Management sees every crew, designer, and appointment on one schedule instead of separate calendars.",
      },
      {
        title: "Connected to the job",
        body: "Each appointment links to the customer, the materials, and the job notes.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Shared calendar for all teams" },
      { label: "Crew and designer assignments" },
      { label: "Drag-and-drop rescheduling" },
      { label: "Crew and customer notifications" },
      { label: "Appointment booking from the portal" },
      { label: "Job and material links" },
    ],
    proof: ["inspired-closets", "how-much"],
    related: otherModules("scheduling-and-dispatch"),
    faqs: [
      {
        q: "Can customers book their own appointments?",
        a: "Yes, through the client portal, within the windows you set.",
      },
      {
        q: "Does it sync with Google Calendar?",
        a: "It can. Most teams end up working from the platform itself because it shows the job details next to the time slot.",
      },
      {
        q: "Can it handle multiple crews and job types?",
        a: "Yes. Designers, installers, and service techs can each have their own view of the same schedule.",
      },
    ],
    cta: "Ready for a schedule everyone trusts?",
  },

  "inventory-and-warehouse": {
    path: osModuleHref("inventory-and-warehouse"),
    crumbs: crumbsFor("Inventory and Warehouse", "inventory-and-warehouse"),
    title: "Custom Inventory & Warehouse Management Software | BLURRD Studio",
    description:
      "Track materials, stock movements, receiving, and job allocations in one system. Custom inventory and warehouse software for installation and service businesses.",
    keywords: [
      "custom inventory management software",
      "warehouse receiving software",
      "materials tracking for contractors",
      "inventory software for installation business",
      "barcode scanning inventory custom",
    ],
    serviceName: "Inventory and Warehouse Software",
    serviceType: "Inventory management software development",
    audience: "Installation, construction, and logistics businesses",
    h1: "Know what's in the warehouse without walking out there.",
    lead: "An inventory tracking app for materials, quantities, receiving, and what's allocated to each job, in the same system as your projects.",
    question: "Why connect inventory to your projects?",
    answer:
      "Because materials are where margins disappear. When inventory is disconnected from jobs, companies reorder what they already have, lose track of what's been received, and find out a job is short when the crew is already on site. Connected inventory shows what's in stock, what's coming in, and what's set aside for each project.",
    problems: [
      "You reorder expensive materials you already had on the shelf.",
      "Shipments come in, and nobody records them until something goes missing.",
      "The crew shows up and the job is short a part.",
    ],
    valueTitle: "What You Get",
    values: [
      {
        title: "Visibility into stock",
        body: "Inventory was one of Inspired Closets' biggest blind spots. Now they can see what they have, what's coming in, and what's tied to each project.",
      },
      {
        title: "Receiving and scanning",
        body: "Warehouse staff record incoming shipments by scanning, and the inventory records update with them.",
      },
      {
        title: "Allocated to jobs",
        body: "Materials are tied to specific projects, so the crew's material list matches what's on the shelf.",
      },
      {
        title: "Fewer unnecessary orders",
        body: "When you can see stock, you stop ordering what you already own.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Material and product catalog" },
      { label: "Stock levels and movements" },
      { label: "Receiving and scanning workflow" },
      { label: "Job and project allocation" },
      { label: "Low-stock alerts" },
      { label: "Inventory reports" },
    ],
    proof: ["inspired-closets"],
    related: otherModules("inventory-and-warehouse"),
    faqs: [
      {
        q: "Can we scan barcodes with a phone?",
        a: "Yes. Receiving and scanning workflows run on a phone or tablet in the warehouse.",
      },
      {
        q: "Does it work for multiple warehouses or trucks?",
        a: "Yes. Stock can be tracked by location, including vehicles.",
      },
      {
        q: "Can it connect to our supplier orders?",
        a: "We can connect purchase orders and incoming shipments so receiving matches what was ordered.",
      },
    ],
    cta: "Ready to stop guessing what's in stock?",
  },

  "payments-and-invoicing": {
    path: osModuleHref("payments-and-invoicing"),
    crumbs: crumbsFor("Payments and Invoicing", "payments-and-invoicing"),
    title: "Custom Payments & Invoicing with Stripe and QuickBooks | BLURRD Studio",
    description:
      "Invoices, deposits, and payments tied to every job, with Stripe and QuickBooks connected. See outstanding balances and payment history without reconciling by hand.",
    keywords: [
      "Stripe QuickBooks integration",
      "invoicing software for contractors",
      "job payment tracking",
      "custom invoicing system",
      "online payments for service business",
    ],
    serviceName: "Payments and Invoicing Integration",
    serviceType: "Payment system integration",
    audience: "Service and installation businesses",
    h1: "Jobs, invoices, and payments that match.",
    lead: "Invoicing software for contractors: payments tied to every job, with Stripe and QuickBooks connected, so you can see who owes what without reconciling by hand.",
    question: "Why connect payments to the job record?",
    answer:
      "So the money and the work tell the same story. When payments live in a separate app, someone has to match deposits to jobs by hand, and outstanding balances get missed. When invoices and payments are part of the job record, managers see balances next to the work, customers pay online, and QuickBooks gets clean data.",
    problems: [
      "Someone spends hours matching payments to jobs every month.",
      "Customers ask for receipts you have to dig up.",
      "You find unpaid balances weeks after the job closed.",
    ],
    valueTitle: "What Changes",
    values: [
      {
        title: "Balances next to the work",
        body: "At Inspired Closets, management records payments, reviews payment history, and sees outstanding balances on each project.",
      },
      {
        title: "Online payments",
        body: "At How Much HVAC, customers pay through the client portal with Stripe and get their receipts there.",
      },
      {
        title: "QuickBooks without re-typing",
        body: "Payment data flows into QuickBooks so your books match your jobs.",
      },
      {
        title: "Deposits and milestones",
        body: "Collect deposits, progress payments, and final balances the way your jobs are actually billed.",
      },
    ],
    includedTitle: "What's Included",
    included: [
      { label: "Invoices tied to jobs" },
      { label: "Stripe online payments" },
      { label: "QuickBooks connection" },
      { label: "Deposits and milestone billing" },
      { label: "Outstanding balance tracking" },
      { label: "Receipts in the client portal" },
    ],
    proof: ["how-much", "inspired-closets"],
    related: otherModules("payments-and-invoicing"),
    faqs: [
      {
        q: "Do we have to switch payment processors?",
        a: "Not necessarily. We build on Stripe most often, and we can work with what you already use.",
      },
      {
        q: "Does it replace QuickBooks?",
        a: "No. It feeds QuickBooks clean data so your accountant keeps working the way they do now.",
      },
      {
        q: "Can we take deposits before a job is scheduled?",
        a: "Yes. Deposits, progress payments, and final balances can all be set up per job.",
      },
    ],
    cta: "Ready for invoices that match the work?",
  },
};
