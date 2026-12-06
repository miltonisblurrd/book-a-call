import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  outputFileTracingIncludes: {
    "/sitemap.xml": [
      "./content/blog/**/*.md",
      "./content/compare/**/*.md",
      "./content/faqs/**/*.md",
      "./content/case-studies/**/*.md",
    ],
  },
  images: { unoptimized: true },
  experimental: {
    devtoolSegmentExplorer: false,
  },
  async headers() {
    return [
      {
        source: "/_next/static/media/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/learn", destination: "/blog", permanent: true },
      { source: "/services/design", destination: "/services/websites", permanent: true },
      {
        source: "/services/development",
        destination: "/services/operating-systems",
        permanent: true,
      },
      {
        source: "/mobile-apps-games",
        destination: "/services/operating-systems/web-and-mobile-apps",
        permanent: true,
      },
      { source: "/blurrd-studio-advantages", destination: "/about", permanent: true },
      { source: "/self-service-project-request", destination: "/book-a-call", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/las-vegas", destination: "/las-vegas/design", permanent: true },
      {
        source: "/blog/2027-web-trends-for-las-vegas-companies",
        destination: "/las-vegas/design",
        permanent: true,
      },
      {
        source: "/blog/brand-and-product-alignment-for-vegas-tech",
        destination: "/las-vegas/branding",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
