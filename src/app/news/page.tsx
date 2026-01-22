import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { NewsHeader } from "@/components/news/NewsHeader";
import { NewsList } from "@/components/news/NewsList";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Latest Van News",
    description: "Stay updated with the latest news, reviews, and insights from the van industry.",
};

export default function NewsPage() {
    return (
        <main>
            <NewsHeader />
            <NewsList />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
