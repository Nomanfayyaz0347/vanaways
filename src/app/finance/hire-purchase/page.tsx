import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { HirePurchaseBanner } from "@/components/finance/hire-purchase/HirePurchaseBanner";
import { HirePurchaseContent } from "@/components/finance/hire-purchase/HirePurchaseContent";

export const metadata: Metadata = {
    title: "Hire Purchase",
    description: "Learn about our Hire Purchase options for owning your next van.",
};

export default function HirePurchasePage() {
    return (
        <main>
            <Breadcrumbs />
            <HirePurchaseBanner />
            <HirePurchaseContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
