import { PublicExperience } from "@/modules/public-experience/ui/PublicExperience";
import { mockVenuePresentation } from "@/modules/venue/infrastructure/mock-venue-presentation";

export default function Home() {
  return <PublicExperience presentation={mockVenuePresentation} />;
}
