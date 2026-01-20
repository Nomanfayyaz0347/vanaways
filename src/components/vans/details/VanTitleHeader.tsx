
'use client'

import React from 'react'
import { VanData } from '@/lib/data/vansData'

interface VanTitleHeaderProps {
    van: VanData
}

export const VanTitleHeader: React.FC<VanTitleHeaderProps> = ({ van }) => {
    return (
        <div className="full-header-default ctr">
            <div className="full-header-intro">
                <div className="manufacturer-header-content" id="manufacturer-header-content">
                    <h1>{van.name}</h1>
                    <p className="text-grey">{van.variant}</p>
                    <br />
                    <div className="deal-box-tags">
                        {van.badges?.primary && (
                            <span className="primary">
                                <span>{van.badges.primary}</span>
                            </span>
                        )}
                        {van.badges?.secondary && (
                            <span className="secondary">
                                <span>{van.badges.secondary}</span>
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="manufacturer-logo">
                {/* Assuming manufacturer logo path conventions or part of van object in future */}
                <img src={`/themes/vanaways/img/manufacturer/${van.manufacturer.slug}.png`} alt={van.manufacturer.name}
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
            </div>
        </div>
    )
}
