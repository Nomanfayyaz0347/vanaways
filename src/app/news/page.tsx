import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Latest Van News",
    description: "Stay updated with the latest news, reviews, and insights from the van industry.",
};

export default function NewsPage() {
    return (
        <main>
            <Breadcrumbs />
            {/* Add specific News list content here later if needed */}
            <div style={{ minHeight: "50vh" }}></div>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
