import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { SEO_PAGE } from "@/data/services";

export const metadata = landingMetadata(SEO_PAGE);

export default function Page() {
  return <LandingPageView page={SEO_PAGE} />;
}
