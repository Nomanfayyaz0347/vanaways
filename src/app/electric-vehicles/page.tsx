import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Electric Vehicles",
    description: "Explore our range of electric vans and vehicles.",
};

export default function ElectricVehiclesPage() {
    return (
        <main>
            <Breadcrumbs />
            <section className="ctr-double" style={{ padding: '40px 0' }}>
                <h1>Electric Vehicles</h1>
                <p>Electric vehicles content goes here.</p>
            </section>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
