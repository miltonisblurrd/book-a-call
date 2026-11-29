import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { OPERATING_SYSTEMS_HUB } from "@/data/operating-systems";

export const metadata = landingMetadata(OPERATING_SYSTEMS_HUB);

export default function Page() {
  return <LandingPageView page={OPERATING_SYSTEMS_HUB} />;
}
