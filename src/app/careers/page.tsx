import { createPageMetadata } from "@/app/metadata";
import CareersExperience from "@/components/CareersExperience";

export const metadata = createPageMetadata(
  "Careers",
  "Explore careers at Talbros Automotive Components Ltd., review opening information, and complete a concept-demo application without sending personal data online.",
  "/careers",
);

export default function CareersPage() {
  return <CareersExperience />;
}
