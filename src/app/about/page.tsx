import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { AboutHeader } from "@/components/about/vanaways/AboutHeader";
import { AboutDetails } from "@/components/about/vanaways/AboutDetails";
import { AboutUSP } from "@/components/about/vanaways/AboutUSP";
import { NavStripSection } from "@/components/home/NavStripSection";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn more about Vanaways, your trusted partner for new van sales and leasing in the UK.",
};

export default function AboutPage() {
    return (
        <main>
            <Breadcrumbs />
            <AboutHeader />
            <AboutDetails />
            <NavStripSection />
            <AboutUSP />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
