import AuditBanner from "@/components/AuditBanner";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import GlowCode from "@/components/GlowCode";
import Navigation from "@/components/Navigation";
import WebflowRuntime from "@/components/WebflowRuntime";
import WebflowSlider from "@/components/WebflowSlider";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import Script from "next/script";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <div className="page-wrapper code">
        <AuditBanner />
        <Navigation />
        <main className="body-wrapper code">
          {children}
          <Footer />
          <GlowCode />
          <WebflowSlider />
        </main>
      </div>
      <WebflowRuntime />
      <Script
        src="https://cdn.jsdelivr.net/gh/miltonisblurrd/backgroundHover@main/scripts.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://unpkg.com/@rive-app/canvas@2.26.4"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdn.jsdelivr.net/gh/miltonisblurrd/image-blurrd-nav@main/webflow-rive-image-blurrd.js"
        strategy="afterInteractive"
      />
    </>
  );
}
