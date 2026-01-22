import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { FinanceLeaseBanner } from "@/components/finance/finance-lease/FinanceLeaseBanner";
import { FinanceLeaseContent } from "@/components/finance/finance-lease/FinanceLeaseContent";

export const metadata: Metadata = {
    title: "Finance Lease",
    description: "Learn about our flexible Finance Lease options for your commercial fleet.",
};

export default function FinanceLeasePage() {
    return (
        <main>
            <Breadcrumbs />
            <FinanceLeaseBanner />
            <FinanceLeaseContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
