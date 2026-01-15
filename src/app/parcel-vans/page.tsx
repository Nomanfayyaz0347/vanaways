import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Parcel Vans",
    description: "Find the perfect parcel delivery van for your business. Explore our range of efficient and reliable parcel vans.",
};

export default function ParcelVansPage() {
    return (
        <main>
            <Breadcrumbs />
            {/* Add specific Parcel Vans content here later if needed */}
            <div style={{ minHeight: "50vh" }}></div>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
