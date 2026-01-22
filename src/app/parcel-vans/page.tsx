import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";
import { ParcelVansBanner } from "@/components/parcel-vans/ParcelVansBanner";
import { ParcelVansContent } from "@/components/parcel-vans/ParcelVansContent";

export const metadata: Metadata = {
    title: "Parcel Vans",
    description: "Find the perfect parcel delivery van for your business. Explore our range of efficient and reliable parcel vans.",
};

export default function ParcelVansPage() {
    return (
        <main>
            <Breadcrumbs />
            <ParcelVansBanner />
            <ParcelVansContent />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
