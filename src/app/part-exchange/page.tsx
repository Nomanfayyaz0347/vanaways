import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { PartExchangeBanner } from "@/components/part-exchange/PartExchangeBanner";
import { ProcessSection } from "@/components/part-exchange/ProcessSection";
import { VideoSection } from "@/components/part-exchange/VideoSection";
import { MaximiseValueSection } from "@/components/part-exchange/MaximiseValueSection";
import { OutstandingFinanceSection } from "@/components/part-exchange/OutstandingFinanceSection";
import { PartExchangeFormSection } from "@/components/part-exchange/PartExchangeFormSection";
import { FeaturedVanDeals } from "@/components/home/FeaturedVanDeals";

export const metadata: Metadata = {
    title: "Part Exchange",
    description: "Easily part exchange your current van for a brand new one with Vanaways.",
};

export default function PartExchangePage() {
    return (
        <main>
            <Breadcrumbs />
            <PartExchangeBanner />
            <ProcessSection />
            <VideoSection />
            <MaximiseValueSection />
            <OutstandingFinanceSection />
            <PartExchangeFormSection />
            <FeaturedVanDeals />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}

