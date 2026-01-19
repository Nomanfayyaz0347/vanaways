import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { GovGrantsBanner } from "@/components/electric-vehicles/gov-grants/GovGrantsBanner";
import { GovGrantsContent } from "@/components/electric-vehicles/gov-grants/GovGrantsContent";

export const metadata: Metadata = {
    title: "Government Grants for Electric Vans",
    description: "Find out about government grants available for purchasing electric vans and how you can benefit.",
};

export default function GovGrantsPage() {
    return (
        <main>
            <Breadcrumbs />
            <GovGrantsBanner />
            <GovGrantsContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
