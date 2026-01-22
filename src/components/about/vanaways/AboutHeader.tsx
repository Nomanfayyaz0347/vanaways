import React from 'react'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const headerData = {
    title: "About Vanaways",
    subheading: "We’re not your standard van dealer.",
    description: "Vanaways isn't your typical van dealer. With free delivery, top-rated customer satisfaction, expert industry knowledge, and excellent value, our team takes time to understand your needs and make sure we meet all your requirements and more!",
    listItems: [
        "Van Sales, Hassle Free",
        "Free UK Delivery",
        "Part Exchange",
        "5 Star Service"
    ],
    rating: {
        label: "Google Rating",
        score: "4.8",
        percentage: "96%"
    },
    image: {
        src: getCloudinaryUrl("/uploads/vanaways-people-image().png"),
        alt: "About Vanaways"
    }
};

export const AboutHeader = () => {
    return (
        <section className="full-header-ctr--alt full-header-overlay full-header-overlay--lighter full-header-overlay--extra ctr-double">
            <div className="full-header-intro full-header-intro--alt">
                <h1>{headerData.title}</h1>
                <h2 className="subheading">{headerData.subheading}</h2>
                <div className="full-header-intro-text">
                    <p>{headerData.description}</p>
                    <ul>
                        {headerData.listItems.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                    <p style={{ textAlign: 'left' }}>&nbsp;</p>
                </div>

                <div className="google-reviews">
                    <Link href="/about/reviews">
                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50">
                            <g id="Group_12" data-name="Group 12" transform="translate(-935 -653)">
                                <g id="Ellipse_2" data-name="Ellipse 2" transform="translate(935 653)" fill="#fff" stroke="#eee" strokeWidth="1">
                                    <circle cx="25" cy="25" r="25" stroke="none"></circle>
                                    <circle cx="25" cy="25" r="24.5" fill="none"></circle>
                                </g>
                                <g id="Google__G__logo_5_" data-name="Google__G__logo (5)" transform="translate(943.643 661.643)">
                                    <path id="Path_2" data-name="Path 2" d="M26.742,13.141A17.645,17.645,0,0,0,26.463,10H12v5.947h8.265a7.081,7.081,0,0,1-3.085,4.621v3.867h4.984a15,15,0,0,0,4.579-11.294Z" transform="translate(4.357 3.564)" fill="#4285f4"></path>
                                    <path id="Path_3" data-name="Path 3" d="M15.889,26.525a14.657,14.657,0,0,0,10.163-3.713l-4.984-3.867A9.233,9.233,0,0,1,7.29,14.1H2.18v3.965A15.342,15.342,0,0,0,15.889,26.525Z" transform="translate(0.467 5.188)" fill="#34a853"></path>
                                    <path id="Path_4" data-name="Path 4" d="M7.757,16.87a8.956,8.956,0,0,1,0-5.835V7.07H2.647a15.2,15.2,0,0,0,0,13.765l3.979-3.1,1.131-.866Z" transform="translate(0 2.404)" fill="#fbbc05"></path>
                                    <path id="Path_5" data-name="Path 5" d="M15.889,7.115A8.379,8.379,0,0,1,21.767,9.4l4.4-4.4A14.733,14.733,0,0,0,15.889,1,15.329,15.329,0,0,0,2.18,9.474l5.11,3.965a9.168,9.168,0,0,1,8.6-6.324Z" transform="translate(0.467)" fill="#ea4335"></path>
                                    <path id="Path_6" data-name="Path 6" d="M1,1H31.713V31.713H1Z" fill="none"></path>
                                </g>
                            </g>
                        </svg>
                        <div className="google-reviews-inner">
                            <span>{headerData.rating.label}</span>
                            <span className="text-highlight-yellow semi-bold">{headerData.rating.score}</span>
                            <div className="review-stars star-rating">
                                <span className="star-rating-active star-rating-active--gold" style={{ width: headerData.rating.percentage }}></span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            <div className="full-header-background--alt" id="full-header-background">
                <picture>
                    <img
                        src={headerData.image.src}
                        alt={headerData.image.alt}
                        loading="lazy"
                        width="810"
                        height="630"
                    />
                </picture>
                <div className="header-lines header-v"></div>
            </div>
        </section>
    )
}
