import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { ChargingElectricVansBanner } from "@/components/electric-vehicles/charging-electric-vans/ChargingElectricVansBanner";
import { ChargingElectricVansContent } from "@/components/electric-vehicles/charging-electric-vans/ChargingElectricVansContent";

export const metadata: Metadata = {
    title: "Charging Electric Vans",
    description: "Learn everything you need to know about charging your electric van at home, work, or on the road.",
};

export default function ChargingElectricVansPage() {
    return (
        <main>
            <Breadcrumbs />
            <ChargingElectricVansBanner />
            <ChargingElectricVansContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
