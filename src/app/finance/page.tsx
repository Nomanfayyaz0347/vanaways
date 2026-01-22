import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { FinanceBanner } from "@/components/finance/FinanceBanner";
import { FinanceContent } from "@/components/finance/FinanceContent";

export const metadata: Metadata = {
    title: "Finance",
    description: "Explore our flexible van finance options tailored to your business needs.",
};

export default function FinancePage() {
    return (
        <main>
            <Breadcrumbs />
            <FinanceBanner />
            <FinanceContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
