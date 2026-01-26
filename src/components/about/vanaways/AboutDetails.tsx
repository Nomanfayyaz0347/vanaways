import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const aboutSections = [
    {
        title: "We're With You",
        content: [
            "We like to keep things simple, making sure you receive your new vehicle hassle free. If you contact us via phone, email or the ‘Contact Us’ form, you will find our account managers have excellent knowledge of the van industry. Our team will take time to understand your requirements to exceed your expectations.",
            "We regularly benchmark the market to make sure that our deals are excellent value for money vs. our competitors."
        ],
        image: getCloudinaryUrl("/uploads/person-preparing-get-driver-license (1)-image(810x630-crop).png"),
        imageAlt: "Account managers",
        reverse: false
    },
    {
        title: "Massive Discounts",
        content: [
            "We commit to deals with major manufacturers to get our huge discounts. New vans from us have big savings off list prices, and we pass these savings directly on to you. This means that we can beat the dealerships prices, as well as delivering new vans to you free of charge, saving you a lot of money and time!"
        ],
        image: getCloudinaryUrl("/uploads/46192-image_810x630-crop_z0yabs.png"),
        imageAlt: "Van discounts",
        reverse: true
    }
];

export const AboutDetails = () => {
    return (
        <div className="about-page ctr-double">
            {aboutSections.map((section, index) => (
                <div
                    key={index}
                    className={`about-section about-section--row ${section.reverse ? 'about-section--row-reverse' : ''}`}
                >
                    <div>
                        <h1>{section.title}</h1>
                        <p>&nbsp;</p>
                        {section.content.map((text, pIndex) => (
                            <p key={pIndex}>{text}</p>
                        ))}
                    </div>
                    <picture>
                        <img
                            src={section.image}
                            alt={section.imageAlt}
                            loading="lazy"
                            width="810"
                            height="630"
                        />
                    </picture>
                </div>
            ))}
        </div>
    )
}
