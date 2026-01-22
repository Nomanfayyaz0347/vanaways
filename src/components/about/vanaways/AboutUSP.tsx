import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const uspData = [
    {
        title: "Van Sales, Hassle Free",
        description: "With every make, model and finance type available, we have a deal that works for you",
        icon: getCloudinaryUrl("/themes/vanaways/img/icons/usps/glass.svg#glass"),
        width: "103px",
        height: "101px"
    },
    {
        title: "Free UK Delivery",
        description: "All of our deals on new vans include free mainland UK delivery direct to your door.",
        icon: getCloudinaryUrl("/themes/vanaways/img/icons/usps/delivery.svg#delivery"),
        width: "137px",
        height: "89px"
    },
    {
        title: "Part Exchange",
        description: "Get the most for your current van with part exchange. We collect your old van from you.",
        icon: getCloudinaryUrl("/themes/vanaways/img/icons/usps/keys.svg#keys"),
        width: "108px",
        height: "101px"
    },
    {
        title: "5 Star Service",
        description: "Don't just take our word for it. Our customer rate us 4.9/5.0",
        icon: getCloudinaryUrl("/themes/vanaways/img/icons/usps/service.svg#service"),
        width: "103px",
        height: "115px"
    }
];

export const AboutUSP = () => {
    return (
        <section className="usp-strip usp-strip--horizontal">
            <div className="usp-strip-content">
                <div className="ctr-double">
                    <div className="usp-strip-intro">
                        <h1>Why Choose Vanaways</h1>
                    </div>
                    <div className="usp-list">
                        {uspData.map((item, index) => (
                            <div key={index} className="usp-list-item">
                                <div className="usp-list-item-icon">
                                    <svg width={item.width} height={item.height}>
                                        <use xlinkHref={item.icon}></use>
                                    </svg>
                                </div>
                                <div className="usp-list-item-text">
                                    <h3 className="text-highlight">{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
