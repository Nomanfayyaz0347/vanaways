import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Part Exchange",
    description: "Easily part exchange your current van for a brand new one with Vanaways.",
};

export default function PartExchangePage() {
    return (
        <main>
            <Breadcrumbs />
            {/* Add specific Part Exchange content here later if needed */}
            <div style={{ minHeight: "50vh" }}></div>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
