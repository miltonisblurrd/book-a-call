import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { WEBFLOW_PAGE } from "@/data/services";

export const metadata = landingMetadata(WEBFLOW_PAGE);

export default function Page() {
  return <LandingPageView page={WEBFLOW_PAGE} />;
}
