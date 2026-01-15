import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactContent } from "@/components/contact/ContactContent";
import { USPSection } from "@/components/home/USPSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with Vanaways for new van sales and leasing. Our dedicated team is here to help you find the best van for your business.",
};

export default function ContactPage() {
    return (
        <main>
            <Breadcrumbs />
            <ContactContent />
            <USPSection />
            <ReviewsSlider />
        </main>
    );
}
