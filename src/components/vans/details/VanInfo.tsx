
import React from 'react'
import Link from 'next/link'
import { VanData } from '@/lib/data/vansData'

interface VanInfoProps {
    van: VanData
}

export const VanInfo: React.FC<VanInfoProps> = ({ van }) => {
    return (
        <div className="van-info">
            <h1 className="h2 mb-2">{van.name}</h1>
            <p className="text-xl text-grey mb-4">{van.variant}</p>

            <div className="price-tag mb-6 p-4 bg-light-grey rounded-lg" style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
                <p className="mb-0">
                    <span className="text-sm">Monthly prices from</span>
                    <br />
                    <span className="text-3xl font-bold text-highlight" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e92a3e' }}>
                        £{van.monthlyPrice}
                    </span>
                    <span className="text-sm"> +VAT</span>
                </p>
            </div>

            <div className="van-highlights mb-6">
                {van.highlight && (
                    <div className="highlight-badge mb-4 inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full" style={{ marginBottom: '15px' }}>
                        <span className="text-highlight font-bold">{van.highlight}</span>
                    </div>
                )}
            </div>

            <div className="van-specs grid grid-cols-2 gap-4 mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '30px' }}>
                <div className="spec-item">
                    <strong className="block text-grey-dark">Transmission</strong>
                    <span>{van.features.transmission}</span>
                </div>
                <div className="spec-item">
                    <strong className="block text-grey-dark">Fuel Type</strong>
                    <span>{van.features.fuelType}</span>
                </div>
                <div className="spec-item">
                    <strong className="block text-grey-dark">Body Type</strong>
                    <span>{van.features.bodyType}</span>
                </div>
                <div className="spec-item">
                    <strong className="block text-grey-dark">Load Length</strong>
                    <span>{van.features.loadLength}</span>
                </div>
                <div className="spec-item">
                    <strong className="block text-grey-dark">Load Height</strong>
                    <span>{van.features.loadHeight}</span>
                </div>
            </div>

            <div className="actions flex gap-4">
                <Link
                    href="/contact-us"
                    className="button button-green button-large w-full text-center"
                    style={{ display: 'inline-block', width: '100%', textAlign: 'center' }}
                >
                    Enquire Now
                </Link>
            </div>
        </div>
    )
}
