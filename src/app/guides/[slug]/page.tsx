import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { GuideContent } from "@/components/guides/GuideContent";
import { guides } from "@/components/guides/guidesData";
import { Metadata } from "next";
import { notFound } from "next/navigation";

// Define the generateStaticParams function
export async function generateStaticParams() {
    return guides.map((guide) => ({
        slug: guide.slug,
    }));
}

// Params type for the page component
type Props = {
    params: Promise<{ slug: string }>;
};

// Generate metadata dynamically
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const guide = guides.find((g) => g.slug === slug);

    if (!guide) {
        return {
            title: "Guide Not Found | Vanaways",
        };
    }

    return {
        title: `${guide.title} | Van Sales Guides | Vanaways`,
        description: guide.excerpt || `Read our guide about ${guide.title}`,
    };
}

export default async function GuideDetailPage({ params }: Props) {
    const { slug } = await params;
    const guide = guides.find((g) => g.slug === slug);

    if (!guide) {
        notFound();
    }

    return (
        <main>
            <Breadcrumbs />
            <GuideContent guide={guide} />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
