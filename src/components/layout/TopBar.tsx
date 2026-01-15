'use client'

import React from 'react'
import Link from 'next/link'

const topBarData = {
    reviews: {
        href: "/about/reviews",
        label: "Google Rating",
        rating: "4.8",
        stars_width: "96%"
    },
    contact: [
        {
            type: "opening",
            content: "<p><strong>MON to FRI</strong> 08:00 - 17:00</p><p><strong>SAT&nbsp;</strong>08:00 - 13:00</p><p><strong>SUN</strong> Closed</p>",
            icon: "/themes/vanaways/img/icons/clock.svg#clock",
            label: "Opening Times",
            isHtmlContent: true,
            href: "#"
        },
        {
            type: "email",
            href: "mailto:leads@vanaways.co.uk",
            icon: "/themes/vanaways/img/icons/envelope-white.svg#envelope",
            label: "Email Us",
            isHtmlContent: false
        },
        {
            type: "phone",
            href: "tel:01174287721",
            icon: "/themes/vanaways/img/icons/phone.svg#phone",
            label: "0117 428 7721",
            isHtmlContent: false
        }
    ]
}

export const TopBar = () => {
    return (
        <div className="top-bar">
            <div className="top-bar-container ctr">
                <ul className="top-bar-links layout inline-list">
                    <li className="top-bar-links-reviews">
                        <Link href={topBarData.reviews.href}>
                            <span>{topBarData.reviews.label}</span>
                            <span className="text-highlight-yellow">{topBarData.reviews.rating}</span>
                            <div className="review-stars star-rating">
                                <span className="star-rating-active star-rating-active--gold" style={{ width: topBarData.reviews.stars_width }}></span>
                            </div>
                        </Link>
                    </li>
                </ul>
                <ul className="top-bar-contact social-links layout inline-list">
                    {topBarData.contact.map((item, index) => (
                        <li key={index} className={`top-bar-contact-${item.type}`}>
                            <a
                                href={item.href}
                                onClick={(e) => item.href === '#' ? e.preventDefault() : null}
                                className={item.type === 'opening' ? "opening-hours-trigger flex items-center gap-2" : "flex items-center gap-2"}
                                target={item.href !== '#' ? "_blank" : undefined}
                                data-content={item.isHtmlContent ? item.content : undefined}
                            >
                                <img alt={`${item.label} Icon`} src={item.icon} className="icon icon-clock" width="14px" height="14px" />
                                {item.type === 'phone' ? (
                                    <span>{item.label}</span>
                                ) : (
                                    item.label
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
