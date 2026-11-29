import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { WEBSITES } from "@/data/services";

export const metadata = landingMetadata(WEBSITES);

export default function Page() {
  return <LandingPageView page={WEBSITES} />;
}
