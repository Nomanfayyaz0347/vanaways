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
    title: 'Electric Vans for Sale | EV Van Deals UK | Vanaways',
    description: 'Browse our range of electric vans. Zero emissions, low running costs, and government grants available. Go green with our electric van deals.',
    keywords: 'electric vans, EV vans, electric commercial vehicles, zero emission vans, electric van deals',
    openGraph: {
        title: 'Electric Vans - Zero Emissions, Low Running Costs | Vanaways',
        description: 'Discover our electric van range with government grants available.',
        images: ['/images/vans-electric-og.jpg'],
    },
    alternates: {
        canonical: 'https://vanaways.co.uk/vans/electric',
    },
}

export default async function VansElectricPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    const params = await searchParams

    // Filter only electric vans
    const electricVans = VANS_DATA.filter(van =>
        van.features.fuelType === 'Electric'
    )

    const vans = electricVans.map(van => ({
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
                                title="Electric Van Offers"
                                className="nav-strip-grid-item--title"
                            />

                            <VanSearchFilters />

                            <VanGrid vans={paginatedVans} />

                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl="/vans/electric"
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
