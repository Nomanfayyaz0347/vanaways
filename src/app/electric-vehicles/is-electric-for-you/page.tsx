import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { IsElectricBanner } from "@/components/electric-vehicles/is-electric-for-you/IsElectricBanner";
import { IsElectricContent } from "@/components/electric-vehicles/is-electric-for-you/IsElectricContent";

export const metadata: Metadata = {
    title: "Is Electric For You?",
    description: "Find out if an electric vehicle is right for your business.",
};

export default function IsElectricForYouPage() {
    return (
        <main>
            <Breadcrumbs />
            <IsElectricBanner />
            <IsElectricContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
