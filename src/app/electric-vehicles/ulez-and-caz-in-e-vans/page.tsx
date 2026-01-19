import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";
import { UlezCazBanner } from "@/components/electric-vehicles/ulez-and-caz-in-e-vans/UlezCazBanner";
import { UlezCazContent } from "@/components/electric-vehicles/ulez-and-caz-in-e-vans/UlezCazContent";

export const metadata: Metadata = {
    title: "ULEZ and CAZ in E-Vans",
    description: "Learn about Ultra Low Emissions Zones (ULEZ) and Clean Air Zones (CAZ) and how they affect your fleet.",
};

export default function UlezCazPage() {
    return (
        <main>
            <Breadcrumbs />
            <UlezCazBanner />
            <UlezCazContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
