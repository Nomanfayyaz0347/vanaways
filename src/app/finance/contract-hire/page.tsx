import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { ContractHireBanner } from "@/components/finance/contract-hire/ContractHireBanner";
import { ContractHireContent } from "@/components/finance/contract-hire/ContractHireContent";

export const metadata: Metadata = {
    title: "Contract Hire",
    description: "Learn about our Contract Hire options for your business fleet.",
};

export default function ContractHirePage() {
    return (
        <main>
            <Breadcrumbs />
            <ContractHireBanner />
            <ContractHireContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
