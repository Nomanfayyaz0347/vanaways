'use client'

import React from 'react'
import Link from 'next/link'
import { HeroSlider } from './HeroSlider'
import { SearchBar } from './SearchBar'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const heroContent = {
    backgroundImage: `url('${getCloudinaryUrl("/themes/vanaways/img/lines-overlay.svg")}')`,
    heading: "Brand New Vans, Free Fast Delivery",
    subheading: "We won’t be beaten on price or customer service.",
    cta: {
        text: "Browse Vans",
        href: "/vans"
    },
    reviews: {
        href: "/about/reviews",
        icon: getCloudinaryUrl("/themes/vanaways/img/icons/google-g-logo.svg"),
        label: "Google Rating",
        score: "4.8",
        starWidth: "96%"
    }
}

export const HeroSection = () => {
    return (
        <section className="full-header-ctr full-header-home">
            <style jsx>{`
                .full-header-background {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                    z-index: 1;
                    pointer-events: none;
                }

                .road-svg {
                    position: absolute;
                    right: 0;
                    top: 0;
                    height: 100%;
                    width: auto;
                    /* Maintaining original perspective */
                    transform: scale(0.8);
                    transform-origin: right center;
                }

                .road-path {
                    stroke-dashoffset: 0;
                    animation: dashForward 20s linear infinite; /* Slowed down to 10s */
                    opacity: 0.8;
                }

                @keyframes dashForward {
                    to {
                        stroke-dashoffset: 1000;
                    }
                }

                .full-header-intro {
                    position: relative;
                    z-index: 2;
                }
            `}</style>
            <div className="full-header-background" id="full-header-background" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' }}>
                <svg
                    className="road-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 848.143 739.698"
                    preserveAspectRatio="xMaxYMid meet"
                    style={{ position: 'absolute', right: -48, top: 51, height: '100%', width: 'auto', transform: 'scale(0.8)', transformOrigin: 'right center' }}
                >
                    <g transform="translate(0.418 1.966)">
                        <g transform="translate(5.082 5.083)">
                            <path className="road-path" d="M87.281,711.779S9.717,520.846,5.665,372.858,72.81,158.711,128.378,122.149,347.756,10.143,378.435,5.5" transform="translate(-5.499 -5.5)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11" strokeDasharray="44 28 75 28 44 28" />
                            <path className="road-path" d="M163.8,711.779S63.4,520.846,58.98,372.858s73.274-214.147,133.915-250.709S432.3,10.143,465.775,5.5" transform="translate(-10.814 -5.5)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11" strokeDasharray="15 28 96 28 15 28" />
                            <path className="road-path" d="M908.594,730S537.762,382.328,532.8,257.3,618.319,66.125,783.875,5.973" transform="translate(-145.74 -5.547)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11" strokeDasharray="44 28 75 28 44 28" />
                            <path className="road-path" d="M986.607,730.383S597.769,382.3,592.8,257.123,726.041,65.723,891.6,5.5" transform="translate(-151.73 -5.5)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11" strokeDasharray="44 28 75 28 44 28" />
                        </g>
                    </g>
                </svg>
            </div>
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
