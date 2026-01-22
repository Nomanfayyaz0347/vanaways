import React from 'react'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface NavStripItem {
    title: string;
    description: string;
    linkHref: string;
    linkText: string;
    backgroundImage: string;
    containerClasses: string;
}

const navStripData: NavStripItem[] = [
    {
        title: "New Van Sales",
        description: "Get the cheapest new van deals in the UK. We offer new van sales and leasing with competitive finance rates and free delivery.",
        linkHref: "/vans",
        linkText: "New Vans",
        backgroundImage: getCloudinaryUrl("/uploads/NewVanSales.png"),
        containerClasses: "nav-strip-grid-item nav-strip-grid-item--road"
    },
    {
        title: "Electric Vans",
        description: "If you’re looking for new electric van deals, look no further. We’re proud to be the home of low cost electric vans.",
        linkHref: "/electric",
        linkText: "Electric Vans",
        backgroundImage: getCloudinaryUrl("/uploads/ElectricVans.png"),
        containerClasses: "nav-strip-grid-item nav-strip-grid-item--dark nav-strip-grid-item--ev"
    },
    {
        title: "Van Fleet",
        description: "Take a look through our range of quality used vans delivered UK wide. Our low cost vans are prepared to the highest standard.",
        linkHref: "/van-fleet",
        linkText: "Van Fleet",
        backgroundImage: getCloudinaryUrl("/uploads/VanFleet.png"),
        containerClasses: "nav-strip-grid-item nav-strip-grid-item--road"
    }
];

export const NavStripSection = () => {
    return (
        <section className="nav-strip">
            <div className="nav-strip-grid nav-strip-grid--three-col">
                {navStripData.map((item, index) => (
                    <div key={index} className={item.containerClasses}>
                        <div className="nav-strip-grid-item-bg" style={{ backgroundImage: `url('${item.backgroundImage}')` }}></div>
                        <div className="nav-strip-grid-item-content nav-strip-grid-item-content--tall">
                            <h2>{item.title}</h2>
                            <p>{item.description}</p>
                            <Link href={item.linkHref} className="button button-hover">{item.linkText}</Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
