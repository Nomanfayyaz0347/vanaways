
import { Metadata } from "next";

import { InsuranceHeader } from "@/components/about/van-insurance/InsuranceHeader";
import { InsuranceContent } from "@/components/about/van-insurance/InsuranceContent";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { PartnerLogos } from "@/components/footer/partners/PartnerLogos";

export const metadata: Metadata = {
    title: "Van Insurance | Get a Quote | Vanaways",
    description: "Compare van insurance quotes and find the right cover for your business. Vanaways works with VanInsurance.co.uk to help you protect your van.",
};

export default function VanInsurancePage() {
    return (
        <main>

            <InsuranceHeader />
            <InsuranceContent />
            <ContactAboutSection />
            <ReviewsSlider />

        </main>
    );
}
