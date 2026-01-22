import React from 'react'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface ContactAboutItem {
    title: string;
    description: string;
    linkHref: string;
    linkText: string;
    backgroundImage: string;
    containerClasses: string;
    bgClasses: string;
}

const contactAboutData: ContactAboutItem[] = [
    {
        title: "Get in Touch",
        description: "With hundreds of brand-new fuel-powered and electric vans in stock, you'll have plenty of options to choose from our range of every make and model.",
        linkHref: "/contact",
        linkText: "Contact Us",
        backgroundImage: getCloudinaryUrl("/uploads/contact-strip-1-image().png"),
        containerClasses: "nav-strip-grid-item nav-strip-grid-item--curve nav-strip-grid-item--short",
        bgClasses: "nav-strip-grid-item-bg nav-strip-grid-item-bg--top nav-strip-grid-item-bg--no-mobile"
    },
    {
        title: "Who We Are",
        description: "We’re not your standard van dealer. Offering brand new vans, we’re here to change the way you make your purchase. Simple, Convenient, On time and at the best possible price.",
        linkHref: "/about",
        linkText: "About Us",
        backgroundImage: getCloudinaryUrl("/uploads/contact-strip-2-image().png"),
        containerClasses: "nav-strip-grid-item nav-strip-grid-item--dark nav-strip-grid-item--v nav-strip-grid-item--short",
        bgClasses: "nav-strip-grid-item-bg nav-strip-grid-item-bg--top nav-strip-grid-item-bg--no-mobile"
    }
];

export const ContactAboutSection = () => {
    return (
        <section className="nav-strip nav-strip--contact">
            <div className="nav-strip-grid nav-strip-grid--two-col">
                {contactAboutData.map((item, index) => (
                    <div key={index} className={item.containerClasses}>
                        <div
                            className={item.bgClasses}
                            style={{ backgroundImage: `url('${item.backgroundImage}')` }}
                        ></div>
                        <div className="nav-strip-grid-item-content">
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
