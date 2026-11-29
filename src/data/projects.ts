export type ProjectSlug = "inspired-closets" | "how-much" | "shipnetwork" | "symphny";

export type Project = {
  slug: ProjectSlug;
  name: string;
  outcome: string;
  href: string;
  image: string;
  tags: readonly string[];
};

export const PROJECTS: Record<ProjectSlug, Project> = {
  "inspired-closets": {
    slug: "inspired-closets",
    name: "Inspired Closets",
    outcome:
      "Asked for an AI dashboard. We built the operating system 19 people run the business on.",
    href: "/case-studies/inspired-closets",
    image: "/images/Group-47629_1.avif",
    tags: ["Brand", "Website", "Operating system"],
  },
  "how-much": {
    slug: "how-much",
    name: "How Much HVAC",
    outcome:
      "Brand, website, and the platform behind it, from first inquiry to paid invoice.",
    href: "/case-studies/how-much",
    image: "/images/Frame-47327-3_1.avif",
    tags: ["Brand", "Website", "Operating system"],
  },
  shipnetwork: {
    slug: "shipnetwork",
    name: "ShipNetwork",
    outcome:
      "Rebrand and a 100+ page site for a national 3PL, rebuilt for faster load times and AI discovery.",
    href: "/case-studies/shipnetwork",
    image: "/images/snhero.png",
    tags: ["Brand", "Website"],
  },
  symphny: {
    slug: "symphny",
    name: "Symphny",
    outcome:
      "Brand and website for an AI platform, written so a buyer can understand what it actually does.",
    href: "/case-studies/symphny",
    image: "/images/symphnyHomeShot.png",
    tags: ["Brand", "Website", "Product"],
  },
};

export const FEATURED_PROJECTS: ProjectSlug[] = [
  "inspired-closets",
  "how-much",
  "shipnetwork",
  "symphny",
];
