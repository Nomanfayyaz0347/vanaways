'use client'

import React from 'react'
import Link from 'next/link'
import { HeroSlider } from './HeroSlider'
import { SearchBar } from './SearchBar'

const heroContent = {
    backgroundImage: "url('/themes/vanaways/img/lines-overlay.svg')",
    heading: "Brand New Vans, Free Fast Delivery",
    subheading: "We won’t be beaten on price or customer service.",
    cta: {
        text: "Browse Vans",
        href: "/vans"
    },
    reviews: {
        href: "/about/reviews",
        icon: "/themes/vanaways/img/icons/google-g-logo.svg",
        label: "Google Rating",
        score: "4.8",
        starWidth: "96%"
    }
}

export const HeroSection = () => {
    return (
        <section className="full-header-ctr full-header-home">
            <div className="full-header-background" id="full-header-background" style={{ backgroundImage: heroContent.backgroundImage }}></div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1>{heroContent.heading}</h1>
                    <p>{heroContent.subheading}</p>

                    <Link suppressHydrationWarning href={heroContent.cta.href} className="button button-hover">{heroContent.cta.text}</Link>
                    <div className="full-header-reviews">
                        <Link href={heroContent.reviews.href}>
                            <img src={heroContent.reviews.icon} alt={heroContent.reviews.label} width="50" height="50" />
                            <div className="full-header-reviews-inner">
                                <span>{heroContent.reviews.label}</span>
                                <span className="text-highlight-yellow">{heroContent.reviews.score}</span>
                                <div className="review-stars star-rating">
                                    <span className="star-rating-active star-rating-active--gold" style={{ width: heroContent.reviews.starWidth }}></span>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                <HeroSlider />
                <SearchBar />
            </div>
        </section>
    )
}
