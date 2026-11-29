import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { LV_WEBSITES } from "@/data/services";

export const metadata = landingMetadata(LV_WEBSITES);

export default function Page() {
  return <LandingPageView page={LV_WEBSITES} />;
}
