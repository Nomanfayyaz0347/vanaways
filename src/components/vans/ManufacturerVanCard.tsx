
'use client'

import React from 'react'
import Link from 'next/link'
import { VanData } from '@/lib/data/vansData'

interface ManufacturerVanCardProps {
    van: VanData
    modelCount?: number
}

const FEATURE_ICONS: Record<string, string> = {
    'Air conditioning': 'air-conditioning.svg#air-conditioning',
    'Cruise control': 'cruise-control.svg#cruise-control',
    'Heated windows': 'heated-windows.svg#heated-windows',
    '7" touch screen': 'touch-screen.svg#touch-screen',
    'Android Auto': 'android-auto.svg#android-auto',
    'Apple Carplay': 'apple-carplay.svg#apple-carplay',
    'Bluetooth': 'bluetooth.svg#bluetooth',
    'Rear parking sensor': 'rear-parking-sensor.svg#rear-parking-sensor',
}

const DEFAULT_FEATURES = [
    'Air conditioning',
    'Bluetooth',
    'Cruise control',
    'Rear parking sensor'
]

export const ManufacturerVanCard: React.FC<ManufacturerVanCardProps> = ({ van }) => {
    // specialized description per user request structure if available, else generic
    // The user example shows model description inside <p>.
    // Since we don't have model description in VanData, specific to each model, 
    // we will use a generic one or empty if not present.
    // However, I can try to construct a description.

    // Check if featuresList exists, otherwise use default
    const features = van.featuresList || DEFAULT_FEATURES

    return (
        <div className="range-box">
            <Link className="range-box-inner" href={`/vans/${van.manufacturer.slug}/${van.slug}`} title={`View ${van.model}`}>
                <div className="range-box-img">
                    <div className="range-box-img-ctr">
                        <img
                            loading="lazy"
                            src={van.image}
                            alt={van.model}
                            onError={(e) => (e.currentTarget.src = '/themes/vanaways/img/placeholder.png')}
                        />
                    </div>
                    <div className="range-box-button">
                        <span className="btn text-button">View&nbsp;All</span>
                    </div>
                </div>
                <div className="range-box-content">
                    <div className="range-box-content-ctr">
                        <h3 className="h1">{van.name}</h3>
                        <p>{/* Description here, maybe leave empty if not available or put van highlight */}
                            {van.highlight ? `Discover the ${van.name} - ${van.highlight}.` : ''}
                        </p>
                    </div>

                    <div className="range-features">
                        <div>
                            <div className="range-features-grid">
                                {features.slice(0, 8).map((feature, index) => {
                                    const iconPath = FEATURE_ICONS[feature]
                                        ? `/themes/vanaways/img/features/${FEATURE_ICONS[feature]}`
                                        : null

                                    if (!iconPath) return null;

                                    return (
                                        <div key={index} className="range-features-grid-item">
                                            <svg width="26" height="26">
                                                <use xlinkHref={iconPath}></use>
                                            </svg>
                                            {feature}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="range-box-extra">
                        <div className="range-box-price">
                            <div className="price-business active">
                                <span className="text">
                                    <span><span className="text-highlight">Monthly prices</span> available from</span>
                                    <span className="text-grey">(per month +&nbsp;VAT)</span>
                                </span>
                                <span className="price"> £{van.monthlyPrice.toFixed(2)}</span>
                            </div>
                        </div>
                        <button title={`View ${van.name} deal`} className="button button-hover button-small button-green">
                            View Offers
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    )
}
