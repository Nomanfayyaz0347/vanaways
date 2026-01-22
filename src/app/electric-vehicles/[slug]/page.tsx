import { electricVehiclePages } from '@/data/electricVehiclesData';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = electricVehiclePages.find(p => p.slug === slug);
    if (!page) return {};
    return {
        title: page.title,
        description: page.description,
    };
}

export async function generateStaticParams() {
    return electricVehiclePages.map(p => ({
        slug: p.slug,
    }));
}


export default async function ElectricVehiclePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = electricVehiclePages.find(p => p.slug === slug);

    if (!page) {
        notFound();
    }

    const { Banner, Content } = page;

    return (
        <main>
            <Breadcrumbs />
            <Banner />
            <Content />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
