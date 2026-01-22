import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { GuidesList } from "@/components/guides/GuidesList";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Van Sales Guides | Van Sales UK | Vanaways",
    description: "Explore Vanaways' comprehensive guides to buying vans. Our expert insights cover various models, features, and buying tips to help you make decisions.",
};

export default function GuidesPage() {
    return (
        <main>
            <Breadcrumbs />
            <GuidesList />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
