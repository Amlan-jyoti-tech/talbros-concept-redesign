import { createPageMetadata } from "@/app/metadata";
import HomeExperience from "@/components/HomeExperience";

export const metadata = createPageMetadata(
  "Home",
  "Explore Talbros Automotive Components Ltd. (est. 1956), including sealing, forging, chassis, anti-vibration products, hoses, divisions, and investor resources.",
  "/",
);

export default function HomePage() {
  return <HomeExperience />;
}
