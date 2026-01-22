import React from 'react'
import Link from 'next/link'
import { manufacturersData } from './manufacturerData'

export const ManufacturerSectionDesktop = () => {
    return (
        <section className="manufacturer-strip">
            <div className="manufacturer-strip-popular ctr-triple">
                <div className="manufacturer-strip-intro">
                    <h2 className="h1">Van Manufacturers</h2>
                </div>
                <div className="manufacturer-strip-ctr">
                    <div className="manufacturer-grid">
                        {manufacturersData.map((manufacturer, index) => (
                            <Link key={index} className="manufacturer-single active" href={manufacturer.href}>
                                <img src={manufacturer.image} alt={manufacturer.name} width="72" height="72" />
                                <div>
                                    <p>{manufacturer.name}</p>
                                    <p>{manufacturer.modelsCount}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="view-all">
                    <Link href="/vans/manufacturers" className="button button-hover">
                        <span>Browse All Manufacturers</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
