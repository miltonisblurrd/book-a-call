import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { ONGOING_SUPPORT } from "@/data/services";

export const metadata = landingMetadata(ONGOING_SUPPORT);

export default function Page() {
  return <LandingPageView page={ONGOING_SUPPORT} />;
}
