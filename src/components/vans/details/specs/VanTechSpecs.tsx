
'use client'

import React from 'react'
import { VanKeySpecs } from './VanKeySpecs'

interface VanTechSpecsProps {
    features: any
}

export const VanTechSpecs: React.FC<VanTechSpecsProps> = ({ features }) => {
    return (
        <div className="deal-bottom ctr">
            <div className="deal-tools">
                { /* Tools buttons placeholder if needed */}
            </div>

            <div className="deal-disclaimer">
                <p className="small">The specification is for a typical vehicle of this model and year when manufactured. Every effort has been made to ensure the accuracy of the information provided however there may be differences to the specification of the actual vehicle in stock, or the vehicle may have been modified. Do not rely entirely on the listed specification and please check to confirm that any features which may influence your decision to buy are present, and the actual specification of the vehicle meets your requirements and expectations.</p>
            </div>

            <VanKeySpecs features={features} />

            {/* Tabs logic would go here essentially, simplifying for now to just show content */}
        </div>
    )
}
