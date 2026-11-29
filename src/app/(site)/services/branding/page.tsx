import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { BRANDING } from "@/data/services";

export const metadata = landingMetadata(BRANDING);

export default function Page() {
  return <LandingPageView page={BRANDING} />;
}
