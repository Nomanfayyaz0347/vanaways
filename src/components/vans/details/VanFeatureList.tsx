
import React from 'react'

interface VanFeatureListProps {
    features: {
        transmission: string
        fuelType: string
        bodyType: string
        loadHeight: string
        loadLength: string
    }
}

export const VanFeatureList: React.FC<VanFeatureListProps> = ({ features }) => {
    return (
        <section className="van-features-section section-padding bg-light-grey" style={{ background: '#f9f9f9', padding: '60px 0' }}>
            <div className="ctr-double">
                <h2 className="h3 mb-6">Vehicle Features</h2>
                <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                    <div className="feature-card p-4 bg-white rounded shadow-sm" style={{ background: 'white', padding: '20px', borderRadius: '4px' }}>
                        <h4 className="font-bold mb-2">Transmission</h4>
                        <p>{features.transmission}</p>
                    </div>
                    <div className="feature-card p-4 bg-white rounded shadow-sm" style={{ background: 'white', padding: '20px', borderRadius: '4px' }}>
                        <h4 className="font-bold mb-2">Fuel Type</h4>
                        <p>{features.fuelType}</p>
                    </div>
                    <div className="feature-card p-4 bg-white rounded shadow-sm" style={{ background: 'white', padding: '20px', borderRadius: '4px' }}>
                        <h4 className="font-bold mb-2">Body Type</h4>
                        <p>{features.bodyType}</p>
                    </div>
                    <div className="feature-card p-4 bg-white rounded shadow-sm" style={{ background: 'white', padding: '20px', borderRadius: '4px' }}>
                        <h4 className="font-bold mb-2">Capacity</h4>
                        <p>{features.loadLength} x {features.loadHeight}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
