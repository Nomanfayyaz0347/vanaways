import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Van Fleet",
    description: "Discover our comprehensive van fleet solutions tailored to your business needs.",
};

export default function VanFleetPage() {
    return (
        <main>
            <Breadcrumbs />
            {/* Add specific Van Fleet content here later if needed */}
            <div style={{ minHeight: "50vh" }}></div>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
