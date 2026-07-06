import { PublicExperience } from "@/modules/public-experience/ui/PublicExperience";
import { mockStumariPresentation } from "@/modules/venue/infrastructure/mock-stumari-presentation";

export default function Home() {
  return <PublicExperience presentation={mockStumariPresentation} />;
}
