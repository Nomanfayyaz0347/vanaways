'use client'

import React from 'react'
import { ManufacturerSectionDesktop } from './ManufacturerSectionDesktop'
import { ManufacturerSectionMobile } from './ManufacturerSectionMobile'
import "./manufacturer-section.css";

export const ManufacturerSection = () => {
    return (
        <>
            <div className="manufacturer-section-desktop">
                <ManufacturerSectionDesktop />
            </div>
            <div className="manufacturer-section-mobile">
                <ManufacturerSectionMobile />
            </div>
        </>
    )
}
