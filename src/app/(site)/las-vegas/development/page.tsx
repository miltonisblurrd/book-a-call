import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { LV_SOFTWARE } from "@/data/services";

export const metadata = landingMetadata(LV_SOFTWARE);

export default function Page() {
  return <LandingPageView page={LV_SOFTWARE} />;
}
