import { Metadata } from 'next'
import { VANS_DATA } from '@/lib/data/vansData'
import { PLACEHOLDER_MANUFACTURERS } from '@/lib/data/placeholders'
import { VanFilters } from '@/components/vans/VanFilters'
import { VanGrid } from '@/components/vans/VanGrid'
import { VanSearchHeader } from '@/components/vans/VanSearchHeader'
import { VanSearchFilters } from '@/components/vans/VanSearchFilters'
import { VanPagination } from '@/components/vans/VanPagination'
import { MobileFilterButton } from '@/components/vans/MobileFilterButton'
import { USPSection } from '@/components/home/USPSection'
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'

export const metadata: Metadata = {
    title: 'Vans Over £500 Per Month | Luxury Van Leasing UK | Vanaways',
    description: 'Browse our range of premium vans over £500 per month. Top specifications and maximum capability.',
    keywords: 'luxury vans, premium van leasing, high-end vans, top spec vans, vans over 500',
    openGraph: {
        title: 'Vans Over £500 Per Month | Luxury Van Leasing UK | Vanaways',
        description: 'Browse our range of premium vans over £500 per month. Top specifications and maximum capability.',
        images: ['/images/vans-budget-og.jpg'],
    },
    alternates: {
        canonical: 'https://vanaways.co.uk/vans/budget/500+',
    },
}

export default async function Budget500PlusPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    const params = await searchParams

    // Filter vans over £500/month
    const filteredVans = VANS_DATA.filter(van =>
        van.monthlyPrice >= 500
    )

    const vans = filteredVans.map(van => ({
        id: van.id,
        name: van.name,
        slug: van.slug,
        manufacturer: {
            id: van.id,
            name: van.manufacturer.name,
            slug: van.manufacturer.slug,
            logo: ''
        },
        monthlyPrice: van.monthlyPrice,
        images: [van.image],
        fuelType: van.features.fuelType,
        transmission: van.features.transmission,
        bodyType: van.features.bodyType,
        loadHeight: van.features.loadHeight,
        loadLength: van.features.loadLength,
        variant: van.variant,
        highlight: van.highlight,
        badges: [van.badges.primary, van.badges.secondary].filter(Boolean) as string[]
    }))

    const manufacturers = PLACEHOLDER_MANUFACTURERS

    const currentPage = parseInt(params.page || '1', 10)
    const perPage = 9
    const totalResults = vans.length
    const totalPages = Math.ceil(totalResults / perPage)

    const startIndex = (currentPage - 1) * perPage
    const endIndex = startIndex + perPage
    const paginatedVans = vans.slice(startIndex, endIndex)

    return (
        <div id="page">
            <Breadcrumbs />
            <div className="body">
                <div className="search ctr">
                    <MobileFilterButton />

                    <div className="search-content" data-module="Van.Size">
                        <section className="search-aside">
                            <VanFilters manufacturers={manufacturers} />
                        </section>

                        <div className="search-results">
                            <VanSearchHeader
                                title="Vans Over £500 Per Month"
                                description="Top-tier van leasing over £500 per month. Our premium range includes the largest vans, highest specifications, and most advanced features available. Perfect for businesses requiring maximum capability."
                                backgroundImage="/uploads/Manufacturers logos (5)-image().png"
                            />

                            <VanSearchFilters />

                            <VanGrid vans={paginatedVans} />

                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl="/vans/budget/500+"
                            />
                        </div>
                    </div>
                </div>

                <USPSection />
                <ContactAboutSection />
                <ReviewsSlider />
            </div>
        </div>
    )
}
