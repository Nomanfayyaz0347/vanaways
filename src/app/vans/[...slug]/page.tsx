
import { Metadata } from 'next'
import { VANS_DATA } from '@/lib/data/vansData'
import { MANUFACTURER_CONTENT } from '@/lib/data/manufacturerContent'
import { ManufacturerVanCard } from '@/components/vans/ManufacturerVanCard'
import { notFound } from 'next/navigation'
import { USPSection } from '@/components/home/USPSection'
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

// NEW COMPONENTS
import { VanBreadcrumbs } from '@/components/vans/details/VanBreadcrumbs'
import { VanTitleHeader } from '@/components/vans/details/VanTitleHeader'
import { VanPriceAside } from '@/components/vans/details/quote/VanPriceAside'
import { VanGallery } from '@/components/vans/details/gallery/VanGallery'
import { VanQuoteSidebar } from '@/components/vans/details/quote/VanQuoteSidebar'
import { VanTechSpecs } from '@/components/vans/details/specs/VanTechSpecs'

interface PageProps {
    params: Promise<{ slug: string[] }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const resolveParams = await params
    const slugParts = resolveParams.slug || []

    if (slugParts.length === 1) {
        const make = slugParts[0]
        const content = MANUFACTURER_CONTENT[make]
        if (content) {
            return {
                title: `${content.title} | Vanaways`,
                description: content.description.substring(0, 160)
            }
        }
    }

    if (slugParts.length === 2) {
        const make = slugParts[0]
        const vanSlug = slugParts[1]

        const van = VANS_DATA.find((v) => v.slug === vanSlug && v.manufacturer.slug === make)
        if (van) {
            return {
                title: `${van.name} | Vanaways`,
                description: `Lease the ${van.name} from Vanaways. ${van.highlight || 'Great deals available.'}`,
            }
        }

        const modelVans = VANS_DATA.filter(v =>
            v.manufacturer.slug === make &&
            v.url.includes(`/vans/${make}/${vanSlug}/`)
        )
        if (modelVans.length > 0) {
            const modelName = vanSlug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')
            return {
                title: `${modelName} Vans | ${make.charAt(0).toUpperCase() + make.slice(1)} | Vanaways`,
                description: `Browse our range of ${make} ${modelName} vans. Found ${modelVans.length} variants.`
            }
        }
    }

    return {
        title: 'Page Not Found | Vanaways'
    }
}

export default async function CatchAllVansPage({ params }: PageProps) {
    const resolveParams = await params
    const slugParts = resolveParams.slug || []

    // =========================================================
    // SCENARIO 1: MANUFACTURER PAGE (e.g. /vans/ford)
    // =========================================================
    if (slugParts.length === 1) {
        const make = slugParts[0]
        const content = MANUFACTURER_CONTENT[make]

        if (!content) return notFound()

        const manufacturerVans = VANS_DATA.filter(van => van.manufacturer.slug === make)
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

    // =========================================================
    // SCENARIO 2: DETAILS PAGE or MODEL GROUP (e.g. /vans/ford/transit)
    // =========================================================
    if (slugParts.length === 2) {
        const make = slugParts[0]
        const vanSlug = slugParts[1]

        // A. Check for specific van variant
        const van = VANS_DATA.find((v) => v.slug === vanSlug && v.manufacturer.slug === make)

        if (van) {
            return (
                <div id="page">
                    <div className="derivative-wrapper range-page">
                        <div className="range-page-main">

                            <VanBreadcrumbs make={van.manufacturer.name} model={van.model} variant={van.variant} />

                            <VanTitleHeader van={van} />

                            <div className="ctr">
                                <VanPriceAside price={van.monthlyPrice} />
                            </div>

                            <VanGallery van={van} />

                            <VanTechSpecs features={van.features} />

                            {/* Additional section strips as per your example HTML at the bottom */}
                            <section className="nav-strip nav-strip--contact ctr">
                                <div className="nav-strip-grid">
                                    <div className="nav-strip-grid-item nav-strip-grid-item--circle">
                                        <div className="nav-strip-grid-item-bg nav-strip-grid-item-bg--top-xl nav-strip-grid-item-bg--no-mobile" style={{ backgroundImage: `url('${getCloudinaryUrl("/themes/vanaways/img/contact-strip-3.png")}')` }}></div>
                                        <div className="nav-strip-grid-item-content">
                                            <h2>Need Finance?</h2>
                                            <p>Buying a pickup for the weekend or running a fleet of vans for your business? We have a number of finance packages to help you fund it.</p>
                                            <ul>
                                                <li>Finance Lease</li>
                                                <li>Hire Purchase</li>
                                                <li>Contract Hire</li>
                                                <li>Outright Purchase</li>
                                            </ul>
                                            <Link href="/finance" className="button button-hover">Find Out More</Link>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <br /><br />

                            <section className="nav-strip nav-strip--contact ctr">
                                <div className="nav-strip-grid">
                                    <div className="nav-strip-grid-item nav-strip-grid-item--dark nav-strip-grid-item--short nav-strip-grid-item--egg">
                                        <div className="nav-strip-grid-item-bg nav-strip-grid-item-bg--no-mobile" style={{ backgroundImage: `url('${getCloudinaryUrl("/themes/vanaways/img/contact-strip-4.png")}')` }}></div>
                                        <div className="nav-strip-grid-item-content">
                                            <h2>Get Your Part Exchange Price Now</h2>
                                            <p>Our promise is simple. We accept any van as part exchange, any condition, any age.</p>
                                            <Link href="/part-exchange" className="button button-hover">Find Out More</Link>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <br /><br /><br />

                            <a href="#range-aside" className="button button-block button-square button-large" id="enquire-scroll">Enquire Now</a>

                        </div>

                        {/* RIGHT SIDEBAR */}
                        <VanQuoteSidebar price={van.monthlyPrice} />



                    </div>
                    <USPSection />
                    <ContactAboutSection />
                    <ReviewsSlider />
                </div>
            )
        }

        // B. Check for Model Group
        const modelVans = VANS_DATA.filter(v =>
            v.manufacturer.slug === make &&
            v.url.includes(`/vans/${make}/${vanSlug}/`)
        )

        if (modelVans.length > 0) {
            const manufacturerContent = MANUFACTURER_CONTENT[make]
            const modelName = vanSlug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')

            return (
                <div id="page">
                    <Breadcrumbs />
                    <section className="manufacturer">
                        <div className="full-header">
                            <div className="ctr-triple">
                                <div className="manufacturer-intro">
                                    <div className="full-header-intro has-description">
                                        <div className="manufacturer-header-content">
                                            <h1>{manufacturerContent?.title || make} - {modelName}</h1>
                                            <div className="manufacturer-header-description">
                                                <p>{manufacturerContent?.description || `Explore our range of ${make} ${modelName} vans.`}</p>
                                            </div>
                                        </div>
                                    </div>
                                    {manufacturerContent?.logo && (
                                        <div className="manufacturer-logo">
                                            <svg width="108px" height="101px">
                                                <use xlinkHref={manufacturerContent.logo}></use>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="ctr-double">
                            <div className="model-count">
                                <h3 className="h2">{modelVans.length} {modelName} Models</h3>
                            </div>

                            <div className="range-list">
                                {modelVans.map(v => (
                                    <ManufacturerVanCard key={v.id} van={v} />
                                ))}
                            </div>
                        </div>
                    </section>
                    <USPSection />
                    <ContactAboutSection />
                    <ReviewsSlider />
                </div>
            )
        }
    }

    return notFound()
}
