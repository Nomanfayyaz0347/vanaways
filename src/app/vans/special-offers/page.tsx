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
    title: 'Special Offer Van Deals | Best Prices UK | Vanaways',
    description: 'Discover our special offer van deals with unbeatable prices. Limited time offers on new vans from top manufacturers.',
    keywords: 'special offer vans, van deals, cheap vans, van offers, discounted vans',
    openGraph: {
        title: 'Special Offer Van Deals - Best Prices | Vanaways',
        description: 'Limited time special offers on new vans. Get the best deals now!',
        images: ['/images/vans-offers-og.jpg'],
    },
    alternates: {
        canonical: 'https://vanaways.co.uk/vans/special-offers',
    },
}

export default async function VansSpecialOffersPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    const params = await searchParams

    // Filter only special offer vans
    const offerVans = VANS_DATA.filter(van =>
        van.badges.primary === 'Special Offer'
    )

    const vans = offerVans.map(van => ({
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
                                title="Top Van Deals at Unbeatable Prices"
                                description="Discover unbeatable deals on brand new vans – Drive away your perfect van today. "
                                backgroundImage="/uploads/Manufacturers logos (5)-image().png"
                                benefits={[
                                    'Free UK Delivery',
                                    'Part Exchanges Welcome',
                                    'Low Rate Finance',
                                    'Manufacturers Warranty',
                                    'Manufacturers Road Side Assistance'
                                ]}
                            />

                            <VanSearchFilters />

                            <VanGrid vans={paginatedVans} />

                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl="/vans/special-offers"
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
