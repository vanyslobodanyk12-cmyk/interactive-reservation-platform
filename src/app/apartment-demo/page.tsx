import { ApartmentWalkthrough } from "@/modules/public-experience/ui/ApartmentWalkthrough";
import { mockApartmentWalkthrough } from "@/modules/venue/infrastructure/mock-apartment-walkthrough";

export default function ApartmentDemoPage() {
  return <ApartmentWalkthrough walkthrough={mockApartmentWalkthrough} />;
}
