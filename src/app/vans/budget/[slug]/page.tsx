import { Metadata } from 'next'
import { notFound } from 'next/navigation'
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

// Budget configurations
const BUDGET_RANGES = {
    'under-200': {
        min: 0,
        max: 200,
        title: 'Vans Under £200 Per Month',
        description: 'Affordable van leasing deals under £200 per month. Perfect for small businesses and startups looking for cost-effective commercial vehicle solutions without compromising on quality.',
        metaTitle: 'Vans Under £200 Per Month | Cheap Van Leasing UK | Vanaways',
        metaDescription: 'Browse our range of affordable vans under £200 per month. Quality commercial vehicles at budget-friendly prices.',
        keywords: 'cheap vans, vans under 200, affordable van leasing, budget vans, cheap commercial vehicles',
    },
    'under-300': {
        min: 0,
        max: 300,
        title: 'Vans Under £300 Per Month',
        description: 'Great value van leasing deals under £300 per month. A wide selection of quality vans from top manufacturers, offering excellent features and reliability at an affordable monthly price.',
        metaTitle: 'Vans Under £300 Per Month | Affordable Van Deals UK | Vanaways',
        metaDescription: 'Browse our range of vans under £300 per month. Quality and value combined.',
        keywords: 'vans under 300, affordable vans, mid-range van leasing, value vans',
    },
    '300-500': {
        min: 300,
        max: 500,
        title: 'Vans £300-£500 Per Month',
        description: 'Premium van leasing in the £300-£500 range. Access higher specification vans with advanced features, larger load capacities, and the latest technology from leading manufacturers.',
        metaTitle: 'Vans £300-£500 Per Month | Premium Van Leasing UK | Vanaways',
        metaDescription: 'Browse our range of premium vans between £300-£500 per month. Higher spec vehicles with advanced features.',
        keywords: 'premium vans, mid-range vans, vans 300-500, quality van leasing',
    },
} as const

type BudgetSlug = keyof typeof BUDGET_RANGES

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const budget = BUDGET_RANGES[slug as BudgetSlug]

    if (!budget) {
        return {
            title: 'Budget Not Found | Vanaways',
        }
    }

    return {
        title: budget.metaTitle,
        description: budget.metaDescription,
        keywords: budget.keywords,
        openGraph: {
            title: budget.metaTitle,
            description: budget.metaDescription,
            images: ['/images/vans-budget-og.jpg'],
        },
        alternates: {
            canonical: `https://vanaways.co.uk/vans/budget/${slug}`,
        },
    }
}

export default async function BudgetPage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    const { slug } = await params
    const searchParamsResolved = await searchParams

    const budget = BUDGET_RANGES[slug as BudgetSlug]

    if (!budget) {
        notFound()
    }

    // Filter vans by price range
    const filteredVans = VANS_DATA.filter(van =>
        van.monthlyPrice >= budget.min && van.monthlyPrice < budget.max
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

    const currentPage = parseInt(searchParamsResolved.page || '1', 10)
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
                                title={budget.title}
                                description={budget.description}
                                backgroundImage="/uploads/Manufacturers logos (5)-image().png"
                            />

                            <VanSearchFilters />

                            <VanGrid vans={paginatedVans} />

                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl={`/vans/budget/${slug}`}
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

// Generate static params for all budget ranges
export async function generateStaticParams() {
    return Object.keys(BUDGET_RANGES).map((slug) => ({
        slug,
    }))
}
