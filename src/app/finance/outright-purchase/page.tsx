import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { OutrightPurchaseBanner } from "@/components/finance/outright-purchase/OutrightPurchaseBanner";
import { OutrightPurchaseContent } from "@/components/finance/outright-purchase/OutrightPurchaseContent";

export const metadata: Metadata = {
    title: "Outright Purchase",
    description: "Learn about the benefits of purchasing your van outright.",
};

export default function OutrightPurchasePage() {
    return (
        <main>
            <Breadcrumbs />
            <OutrightPurchaseBanner />
            <OutrightPurchaseContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
