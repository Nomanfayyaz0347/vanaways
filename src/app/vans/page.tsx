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
import { ContactSectionBlock } from '@/components/guides/blocks/ContactSectionBlock'
import { ReviewsSlider } from '@/components/home/ReviewsSlider'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'

export const metadata: Metadata = {
    title: 'New & Used Vans for Sale | Best Van Deals UK | Vanaways',
    description:
        'Browse our extensive range of new and used vans from top manufacturers. Competitive prices, flexible finance options, and free UK delivery.',
    keywords: 'vans for sale, new vans, used vans, commercial vehicles, van deals, van finance',
    openGraph: {
        title: 'Vans for Sale - Best Deals in the UK | Vanaways',
        description: 'Find your perfect van from our extensive range. Competitive prices and flexible finance options.',
        images: ['/images/vans-og.jpg'],
    },
    alternates: {
        canonical: 'https://vanaways.co.uk/vans',
    },
}

export default async function VansPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    // Await searchParams (Next.js 15 requirement)
    const params = await searchParams

    // Use real van data
    const vans = VANS_DATA.map(van => ({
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

    // Paginate vans
    const startIndex = (currentPage - 1) * perPage
    const endIndex = startIndex + perPage
    const paginatedVans = vans.slice(startIndex, endIndex)

    return (
        <div id="page">
            <Breadcrumbs />
            <div className="body">
                <div className="search ctr">
                    {/* Mobile Filter Button */}
                    <MobileFilterButton />

                    <div className="search-content" data-module="Van.Size">
                        {/* Sidebar Filters */}
                        <section className="search-aside">
                            <VanFilters manufacturers={manufacturers} />
                        </section>

                        {/* Main Content */}
                        <div className="search-results">
                            {/* Header */}
                            <VanSearchHeader
                                title="New Van Deals"
                                description="Browse our extensive range of new vans from top manufacturers. We offer competitive prices, flexible finance options, and free UK delivery on all new vans."
                                backgroundImage="/uploads/Manufacturers logos (5)-image().png"
                            />

                            {/* Search Filters & Sort */}
                            <VanSearchFilters />



                            {/* Van Grid */}
                            <VanGrid vans={paginatedVans} />

                            {/* Pagination Bottom */}
                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl="/vans"
                            />
                        </div>
                    </div>
                </div>

                {/* USP Section */}
                <USPSection />

                <ContactAboutSection />

                {/* Reviews */}
                <ReviewsSlider />
            </div>
        </div>
    )
}
