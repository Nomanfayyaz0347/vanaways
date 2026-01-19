import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { EVanPayloadsBanner } from "@/components/electric-vehicles/e-van-payloads/EVanPayloadsBanner";
import { EVanPayloadsContent } from "@/components/electric-vehicles/e-van-payloads/EVanPayloadsContent";

export const metadata: Metadata = {
    title: "Electric Van Payloads",
    description: "Understand the payload regulations and capacity differences between electric and diesel vans.",
};

export default function EVanPayloadsPage() {
    return (
        <main>
            <Breadcrumbs />
            <EVanPayloadsBanner />
            <EVanPayloadsContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
