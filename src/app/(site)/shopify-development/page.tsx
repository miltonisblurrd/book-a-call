import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { SHOPIFY_PAGE } from "@/data/services";

export const metadata = landingMetadata(SHOPIFY_PAGE);

export default function Page() {
  return <LandingPageView page={SHOPIFY_PAGE} />;
}
