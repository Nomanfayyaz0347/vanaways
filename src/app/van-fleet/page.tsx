import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { VanFleetBanner } from "@/components/van-fleet/VanFleetBanner";
import { TrustedFleetPartner } from "@/components/van-fleet/TrustedFleetPartner";
import { USPSection } from "@/components/home/USPSection";
import { FleetExperts } from "@/components/van-fleet/FleetExperts";
import { FleetFAQContact } from "@/components/van-fleet/FleetFAQContact";

export const metadata: Metadata = {
    title: "Van Fleets",
    description: "Discover our comprehensive van fleet solutions tailored to your business needs.",
};

export default function VanFleetPage() {
    return (
        <main style={{ background: '#f5f6f7' }}>
            <Breadcrumbs />
            <VanFleetBanner />
            <TrustedFleetPartner />
            <USPSection />
            <FleetExperts />
            <FleetFAQContact />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
