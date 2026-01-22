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

// Van type configurations
const VAN_TYPES = {
    'panel-van-small': {
        bodyType: 'Panel Van Small',
        title: 'Small Panel Vans',
        description: 'Perfect for city deliveries and navigating tight spaces. Our small panel vans offer excellent fuel efficiency and maneuverability while providing ample cargo space for your business needs.',
        metaTitle: 'Small Panel Vans for Sale | Compact Vans UK | Vanaways',
        metaDescription: 'Browse our range of small panel vans perfect for city deliveries and tight spaces. Compact, efficient, and affordable.',
        keywords: 'small panel vans, compact vans, city vans, small commercial vehicles',
    },
    'panel-van-medium': {
        bodyType: 'Panel Van Medium',
        title: 'Medium Panel Vans',
        description: 'The perfect balance of cargo space and drivability. Our medium panel vans are the most popular choice for businesses, offering versatile load capacity while remaining easy to drive and park.',
        metaTitle: 'Medium Panel Vans for Sale | Mid-Size Vans UK | Vanaways',
        metaDescription: 'Browse our range of medium panel vans - the perfect balance of cargo space and drivability. Ideal for most business needs.',
        keywords: 'medium panel vans, mid-size vans, medium commercial vehicles, panel vans',
    },
    'panel-van-large': {
        bodyType: 'Panel Van Large',
        title: 'Large Panel Vans',
        description: 'Maximum cargo capacity for your biggest jobs. Our large panel vans offer the most load space, perfect for heavy-duty deliveries, removals, and transporting bulky items.',
        metaTitle: 'Large Panel Vans for Sale | Big Vans UK | Vanaways',
        metaDescription: 'Browse our range of large panel vans for maximum cargo capacity. Perfect for heavy-duty deliveries and large loads.',
        keywords: 'large panel vans, big vans, large commercial vehicles, high capacity vans',
    },
    'pickup': {
        bodyType: 'Pickup',
        title: 'Pickup Trucks',
        description: 'Versatile, rugged, and ready for anything. Our pickup trucks combine the practicality of a commercial vehicle with the comfort and style of an SUV. Perfect for work, lifestyle, and off-road adventures.',
        metaTitle: 'Pickup Trucks for Sale | 4x4 Pickups UK | Vanaways',
        metaDescription: 'Browse our range of pickup trucks - versatile, rugged, and perfect for both work and lifestyle. 4x4 capability available.',
        keywords: 'pickup trucks, pickups, 4x4 pickups, commercial pickups, work trucks',
    },
    'combi-van': {
        bodyType: 'Combi Van',
        title: 'Combi Vans',
        description: 'The best of both worlds - crew and cargo space. Our combi vans feature a second row of seats while maintaining substantial load capacity, perfect for teams that need to transport both people and equipment.',
        metaTitle: 'Combi Vans for Sale | Crew Vans UK | Vanaways',
        metaDescription: 'Browse our range of combi vans with crew and cargo space. Perfect for teams on the move.',
        keywords: 'combi vans, crew vans, double cab vans, combi commercial vehicles',
    },
    'single-cab-tipper': {
        bodyType: 'Single Cab Tipper',
        title: 'Single Cab Tippers',
        description: 'Heavy-duty tipping capability for construction and landscaping. Our single cab tippers are built tough for demanding jobs, making light work of moving materials and waste.',
        metaTitle: 'Single Cab Tippers for Sale | Tipper Trucks UK | Vanaways',
        metaDescription: 'Browse our range of single cab tippers perfect for construction and landscaping work.',
        keywords: 'single cab tippers, tipper trucks, construction vehicles, tipper vans',
    },
    'double-cab-tipper': {
        bodyType: 'Double Cab Tipper',
        title: 'Double Cab Tippers',
        description: 'Crew capacity with tipping functionality. Our double cab tippers seat up to 7 people while providing heavy-duty tipping capability, ideal for construction crews.',
        metaTitle: 'Double Cab Tippers for Sale | Crew Tipper Trucks UK | Vanaways',
        metaDescription: 'Browse our range of double cab tippers with crew seating and tipping capability.',
        keywords: 'double cab tippers, crew tippers, construction crew vehicles, tipper trucks',
    },
    'single-cab-dropside': {
        bodyType: 'Single Cab Dropside',
        title: 'Single Cab Dropsides',
        description: 'Easy loading from all sides. Our single cab dropsides feature drop-down sides for convenient loading and unloading of materials, tools, and equipment.',
        metaTitle: 'Single Cab Dropsides for Sale | Dropside Trucks UK | Vanaways',
        metaDescription: 'Browse our range of single cab dropsides with easy access from all sides.',
        keywords: 'single cab dropsides, dropside trucks, flatbed vans, commercial dropsides',
    },
    'double-cab-dropside': {
        bodyType: 'Double Cab Dropside',
        title: 'Double Cab Dropsides',
        description: 'Crew seating with dropside convenience. Our double cab dropsides combine crew capacity with the versatility of drop-down sides for easy loading.',
        metaTitle: 'Double Cab Dropsides for Sale | Crew Dropside Trucks UK | Vanaways',
        metaDescription: 'Browse our range of double cab dropsides with crew seating and dropside functionality.',
        keywords: 'double cab dropsides, crew dropsides, flatbed crew trucks, commercial dropsides',
    },
    'low-loaders': {
        bodyType: 'Low Loader',
        title: 'Low Loaders',
        description: 'Specialized low-height loading for heavy equipment. Our low loaders make it easy to transport machinery, vehicles, and other heavy items with their low deck height.',
        metaTitle: 'Low Loaders for Sale | Low Deck Trucks UK | Vanaways',
        metaDescription: 'Browse our range of low loaders perfect for transporting heavy equipment and machinery.',
        keywords: 'low loaders, low deck trucks, equipment transporters, machinery carriers',
    },
    'luton': {
        bodyType: 'Luton',
        title: 'Luton Vans',
        description: 'Maximum volume for removals and deliveries. Our Luton vans feature an extended body over the cab, providing exceptional load volume for furniture, removals, and large deliveries.',
        metaTitle: 'Luton Vans for Sale | Box Vans UK | Vanaways',
        metaDescription: 'Browse our range of Luton vans with maximum load volume for removals and deliveries.',
        keywords: 'luton vans, box vans, removal vans, large delivery vans',
    },
    'car-derived-van': {
        bodyType: 'Car Derived Van',
        title: 'Car Derived Vans',
        description: 'Car comfort with van practicality. Our car derived vans offer the driving experience and efficiency of a car with the cargo space of a small van, perfect for urban deliveries.',
        metaTitle: 'Car Derived Vans for Sale | CDV UK | Vanaways',
        metaDescription: 'Browse our range of car derived vans combining car comfort with van practicality.',
        keywords: 'car derived vans, CDV, small vans, urban delivery vans',
    },
    'curtain-side': {
        bodyType: 'Curtain Side',
        title: 'Curtain Side Vans',
        description: 'Easy side access for efficient loading. Our curtain side vans feature sliding curtains instead of solid panels, allowing quick access to your cargo from the side.',
        metaTitle: 'Curtain Side Vans for Sale | Curtainsider Trucks UK | Vanaways',
        metaDescription: 'Browse our range of curtain side vans with easy side access for efficient loading.',
        keywords: 'curtain side vans, curtainsiders, side loading vans, commercial curtain vans',
    },
} as const

type VanTypeSlug = keyof typeof VAN_TYPES

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const vanType = VAN_TYPES[slug as VanTypeSlug]

    if (!vanType) {
        return {
            title: 'Van Type Not Found | Vanaways',
        }
    }

    return {
        title: vanType.metaTitle,
        description: vanType.metaDescription,
        keywords: vanType.keywords,
        openGraph: {
            title: vanType.metaTitle,
            description: vanType.metaDescription,
            images: ['/images/vans-og.jpg'],
        },
        alternates: {
            canonical: `https://vanaways.co.uk/van-types/${slug}`,
        },
    }
}

export default async function VanTypePage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ page?: string; sort?: string }>
}) {
    const { slug } = await params
    const searchParamsResolved = await searchParams

    const vanType = VAN_TYPES[slug as VanTypeSlug]

    if (!vanType) {
        notFound()
    }

    // Filter vans by body type
    const filteredVans = VANS_DATA.filter(van =>
        van.features.bodyType === vanType.bodyType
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
                                title={vanType.title}
                                description={vanType.description}
                                backgroundImage="/uploads/Manufacturers logos (5)-image().png"
                            />

                            <VanSearchFilters />

                            <VanGrid vans={paginatedVans} />

                            <VanPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalResults={totalResults}
                                perPage={perPage}
                                baseUrl={`/van-types/${slug}`}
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

// Generate static params for all van types
export async function generateStaticParams() {
    return Object.keys(VAN_TYPES).map((slug) => ({
        slug,
    }))
}
