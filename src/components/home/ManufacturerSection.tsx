import React from 'react'
import Link from 'next/link'

interface Manufacturer {
    name: string;
    href: string;
    image: string;
    modelsCount: string;
}

const manufacturersSafe: Manufacturer[] = [
    { name: 'Citroën', href: '/vans/citroen', image: '/themes/vanaways/img/manufacturer/citroen.webp', modelsCount: '4 Models' },
    { name: 'Fiat', href: '/vans/fiat', image: '/themes/vanaways/img/manufacturer/fiat.webp', modelsCount: '3 Models' },
    { name: 'Ford', href: '/vans/ford', image: '/themes/vanaways/img/manufacturer/ford.webp', modelsCount: '5 Models' },
    { name: 'Maxus', href: '/vans/maxus', image: '/themes/vanaways/img/manufacturer/maxus.webp', modelsCount: '7 Models' },
    { name: 'Mercedes-Benz', href: '/vans/mercedes-benz', image: '/themes/vanaways/img/manufacturer/mercedes-benz.webp', modelsCount: '3 Models' },
    { name: 'Nissan', href: '/vans/nissan', image: '/themes/vanaways/img/manufacturer/nissan.webp', modelsCount: '3 Models' },
    { name: 'Peugeot', href: '/vans/peugeot', image: '/themes/vanaways/img/manufacturer/peugeot.webp', modelsCount: '3 Models' },
    { name: 'Renault', href: '/vans/renault', image: '/themes/vanaways/img/manufacturer/renault.webp', modelsCount: '3 Models' },
    { name: 'Toyota', href: '/vans/toyota', image: '/themes/vanaways/img/manufacturer/toyota.webp', modelsCount: '5 Models' },
];

export const ManufacturerSection = () => {
    return (
        <section className="manufacturer-strip">
            <div className="manufacturer-strip-popular ctr-triple">
                <div className="manufacturer-strip-intro">
                    <h2 className="h1">Van Manufacturers</h2>
                </div>
                <div className="manufacturer-strip-ctr">
                    <div className="manufacturer-grid">
                        {manufacturersSafe.map((manufacturer, index) => (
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
