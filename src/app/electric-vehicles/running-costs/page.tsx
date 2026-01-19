import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { RunningCostsBanner } from "@/components/electric-vehicles/running-costs/RunningCostsBanner";
import { RunningCostsContent } from "@/components/electric-vehicles/running-costs/RunningCostsContent";

export const metadata: Metadata = {
    title: "Running Costs of Electric Vans",
    description: "Discover the cost savings of switching to an electric van, including lower fuel and maintenance costs.",
};

export default function RunningCostsPage() {
    return (
        <main>
            <Breadcrumbs />
            <RunningCostsBanner />
            <RunningCostsContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
