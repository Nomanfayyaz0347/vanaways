
import { Metadata } from 'next'
import Link from 'next/link'
import { VANS_DATA } from '@/lib/data/vansData'
import { MANUFACTURER_CONTENT } from '@/lib/data/manufacturerContent'
import { ManufacturerVanCard } from '@/components/vans/ManufacturerVanCard'
import { notFound } from 'next/navigation'
import { USPSection } from '@/components/home/USPSection'
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'

interface PageProps {
    params: Promise<{ make: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { make } = await params
    const content = MANUFACTURER_CONTENT[make]

    if (!content) {
        return {
            title: 'Manufacturer Not Found | Vanaways'
        }
    }

    return {
        title: `${content.title} | Vanaways`,
        description: content.description.substring(0, 160)
    }
}

export default async function ManufacturerPage({ params }: PageProps) {
    const { make } = await params
    const content = MANUFACTURER_CONTENT[make]

    if (!content) {
        return notFound()
    }

    // Filter vans by manufacturer slug
    const manufacturerVans = VANS_DATA.filter(van => van.manufacturer.slug === make)

    // Optional: grouping or unique models. For now, list all available "vans" (which seem to be variants or models)
    // The user example had "3 Nissan Van Models" and listed 3 specific items.
    // If we have duplicate model names with different variants, we might want to group, but let's list distinct items for now.

    const modelCount = manufacturerVans.length

    return (
        <div id="page">
            <Breadcrumbs />

            <section className="manufacturer">
                <div className="full-header">
                    <div className="ctr-triple">
                        <div className="manufacturer-intro">
                            <div className="full-header-intro has-description">
                                <div className="manufacturer-header-content" id="manufacturer-header-content">
                                    <h1>{content.title}</h1>
                                    <div className="manufacturer-header-description">
                                        <p>{content.description}</p>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="visuallyhidden" id="show-description">
                                    Read More
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12.503" height="8.434" viewBox="0 0 12.503 8.434">
                                        <path id="Path_10329" data-name="Path 10329" d="M974.917,946.017l4.491,5.424,4.491-5.424" transform="translate(-973.157 -944.257)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                                    </svg>
                                </a>
                            </div>
                            <div className="manufacturer-logo">
                                <svg width="108px" height="101px">
                                    <use xlinkHref={content.logo}></use>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ctr-double">
                    <div className="model-count">
                        <h3 className="h2">{modelCount} {make.charAt(0).toUpperCase() + make.slice(1)} Van Models</h3>
                    </div>

                    <div className="range-list">
                        {manufacturerVans.map(van => (
                            <ManufacturerVanCard key={van.id} van={van} />
                        ))}

                        {manufacturerVans.length === 0 && (
                            <div className="text-center py-12">
                                <p>No vans currently available for this manufacturer.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <USPSection />
            <ContactAboutSection />
            <ReviewsSlider />
        </div>
    )
}
