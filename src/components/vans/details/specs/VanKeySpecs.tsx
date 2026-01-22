import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface VanKeySpecsProps {
    features: {
        transmission: string
        fuelType: string
        bodyType: string
        loadHeight: string
        loadLength: string
    }
}

export const VanKeySpecs: React.FC<VanKeySpecsProps> = ({ features }) => {
    return (
        <div className="deal-spec" id="key-features">
            <div className="deal-box-features">
                <h2>Key Specs</h2>
                <div className="feature-list">
                    <div className="feature">
                        <div className="feature-icon">
                            <img src={getCloudinaryUrl("/themes/vanaways/img/icons/features/transmission.svg")} width="30" height="30" alt="Transmission" />
                        </div>
                        <div className="feature-text">
                            <span className="feature-text-value">{features.transmission}</span>
                            <span className="feature-text-title">Transmission</span>
                        </div>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">
                            <img src={getCloudinaryUrl("/themes/vanaways/img/icons/features/diesel.svg")} width="30" height="30" alt="Fuel Type" />
                        </div>
                        <div className="feature-text">
                            <span className="feature-text-value">{features.fuelType}</span>
                            <span className="feature-text-title">Fuel Type</span>
                        </div>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">
                            <img src={getCloudinaryUrl("/themes/vanaways/img/icons/features/van.svg")} width="30" height="30" alt="Bodytype" />
                        </div>
                        <div className="feature-text">
                            <span className="feature-text-value">{features.bodyType}</span>
                            <span className="feature-text-title">Bodytype</span>
                        </div>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">
                            <img src={getCloudinaryUrl("/themes/vanaways/img/icons/features/load-height.svg")} width="30" height="30" alt="Load Height" />
                        </div>
                        <div className="feature-text">
                            <span className="feature-text-value">{features.loadHeight}</span>
                            <span className="feature-text-title">Load Height</span>
                        </div>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">
                            <img src={getCloudinaryUrl("/themes/vanaways/img/icons/features/load-length.svg")} width="30" height="30" alt="Load Length" />
                        </div>
                        <div className="feature-text">
                            <span className="feature-text-value">{features.loadLength}</span>
                            <span className="feature-text-title">Load Length</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
