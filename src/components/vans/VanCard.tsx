'use client'

import Link from 'next/link'
import Image from 'next/image'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface Van {
    id: number
    name: string
    slug: string
    monthlyPrice: number
    images: string[]
    manufacturer: {
        name: string
        slug: string
    }
    badges?: string[]
    fuelType?: string
    transmission?: string
    bodyType?: string
    loadHeight?: string
    loadLength?: string
    variant?: string
    highlight?: string
}

interface VanCardProps {
    van: Van
}

const featureConfig = [
    { key: 'transmission', icon: 'transmission.svg', label: 'Transmission' },
    { key: 'fuelType', icon: 'diesel.svg', label: 'Fuel Type' },
    { key: 'bodyType', icon: 'vans.svg', label: 'Bodytype' },
    { key: 'loadHeight', icon: 'load-height.svg', label: 'Load Height' },
    { key: 'loadLength', icon: 'load-length.svg', label: 'Load Length' },
] as const

export function VanCard({ van }: VanCardProps) {
    const vanUrl = `/vans/${van.manufacturer.slug}/${van.slug}`

    return (
        <div className="deal-box">
            <div className="deal-box-inner">
                {/* Image Section */}
                <Link href={vanUrl} title={`View ${van.name} deal`}>
                    <div className="deal-box-img">
                        <div className="inner">

                            <img
                                loading="lazy"
                                src={getCloudinaryUrl(van.images[0] || '/themes/vanaways/img/placeholder.png')}
                                alt={van.name}
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.src = getCloudinaryUrl('/themes/vanaways/img/placeholder.png')
                                }}
                            />

                            {van.highlight && (
                                <div className="deal-box-highlight module">
                                    <span>{van.highlight}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Title Section */}
                    <div className="deal-box-title ">
                        <div className="deal-box-content">
                            <h3>
                                <span className="text-highlight">
                                    {van.name}
                                </span>
                            </h3>
                            {van.variant && <p className="text-grey">{van.variant}</p>}
                        </div>
                    </div>

                    {/* Badges/Tags */}
                    {van.badges && van.badges.length > 0 && (
                        <div className="deal-box-tags ">
                            {van.badges[0] && (
                                <span className="primary">
                                    <span>{van.badges[0]}</span>
                                </span>
                            )}
                            {van.badges[1] && (
                                <span className="secondary">
                                    <span>{van.badges[1]}</span>
                                </span>
                            )}
                        </div>
                    )}

                    {/* Features */}
                    <div className="deal-box-features ">
                        <div className="feature-list">
                            {van.transmission && (
                                <div className="feature">
                                    <div className="feature-icon">
                                        <img
                                            src={getCloudinaryUrl("/themes/vanaways/img/icons/features/transmission.svg")}
                                            width="30"
                                            height="30"
                                            alt="Transmission"
                                        />
                                    </div>
                                    <div className="feature-text">
                                        <span>{van.transmission}</span>
                                    </div>
                                </div>
                            )}
                            {van.fuelType && (
                                <div className="feature">
                                    <div className="feature-icon">
                                        <img
                                            src={getCloudinaryUrl("/themes/vanaways/img/icons/features/diesel.svg")}
                                            width="30"
                                            height="30"
                                            alt="Fuel Type"
                                        />
                                    </div>
                                    <div className="feature-text">
                                        <span>{van.fuelType}</span>
                                    </div>
                                </div>
                            )}
                            {van.bodyType && (
                                <div className="feature">
                                    <div className="feature-icon">
                                        <img
                                            src={getCloudinaryUrl("https://res.cloudinary.com/dcmc0uaio/image/upload/v1769439149/van_rq9kwb.svg")}
                                            width="30"
                                            height="30"
                                            alt="Bodytype"
                                        />
                                    </div>
                                    <div className="feature-text">
                                        <span>{van.bodyType}</span>
                                    </div>
                                </div>
                            )}
                            {van.loadHeight && (
                                <div className="feature">
                                    <div className="feature-icon">
                                        <img
                                            src={getCloudinaryUrl("/themes/vanaways/img/icons/features/load-height.svg")}
                                            width="30"
                                            height="30"
                                            alt="Load Height"
                                        />
                                    </div>
                                    <div className="feature-text">
                                        <span>{van.loadHeight}</span>
                                    </div>
                                </div>
                            )}
                            {van.loadLength && (
                                <div className="feature">
                                    <div className="feature-icon">
                                        <img
                                            src={getCloudinaryUrl("/themes/vanaways/img/icons/features/load-length.svg")}
                                            width="30"
                                            height="30"
                                            alt="Load Length"
                                        />
                                    </div>
                                    <div className="feature-text">
                                        <span>{van.loadLength}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Price Section */}
                    <div className="deal-box-bottom ">
                        <div className="price">
                            <div className="price-amount">
                                <p className="price-business active">
                                    <span>
                                        <span className="small">
                                            <span className="text-highlight medium">Monthly prices</span> available from
                                        </span>
                                        <span>(per month + VAT)</span>
                                    </span>
                                    {/* <Link
                                    href={vanUrl}
                                    title={`View ${van.name} deal`}
                                    className="button button-hover button-small button-green"
                                >
                                    View Deal
                                </Link> */}
                                    <span>
                                        <span className="price text-highlight medium">
                                            £{van.monthlyPrice}.<span>00</span>
                                        </span>
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    )
}
