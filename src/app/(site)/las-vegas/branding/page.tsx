import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { LV_BRANDING } from "@/data/services";

export const metadata = landingMetadata(LV_BRANDING);

export default function Page() {
  return <LandingPageView page={LV_BRANDING} />;
}
