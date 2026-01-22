'use client'

import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./partners.css";

export const partnerLogos = [
    { src: "/themes/vanaways/img/logos/partners/bvrla-logo.png", alt: "Bvrla" },
    { src: "/themes/vanaways/img/logos/partners/leaseplan.png", alt: "Leaseplan" },
    { src: "/themes/vanaways/img/logos/partners/BNP_Paribas.png", alt: "BNP Paribas" },
    { src: "/themes/vanaways/img/logos/partners/motonovo.png", alt: "MotoNovo" },
    { src: "/themes/vanaways/img/logos/partners/Mobilize.png", alt: "Mobilize Financial Services" },
    { src: "/themes/vanaways/img/logos/partners/LexAutolease.jpg", alt: "Lex" },
    { src: "/themes/vanaways/img/logos/partners/ALD-Automotive.jpg", alt: "ALD Automotive" },
    { src: "/themes/vanaways/img/logos/partners/close-brothers-asset.jpg", alt: "Close Brothers Asset Finance" }
];

const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`partners-arrow partners-next ${className}`}
            style={{ ...style, display: "flex" }}
            onClick={onClick}
            aria-label="Next"
        >
            »
        </button>
    );
}

const PrevArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`partners-arrow partners-prev ${className}`}
            style={{ ...style, display: "flex" }}
            onClick={onClick}
            aria-label="Previous"
        >
            «
        </button>
    );
}

export const PartnerLogos = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,

        responsive: [
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ]
    };

    return (
        <section className="partner-logos ctr-double">
            <div className="full-width-container partner-logos-container">
                {/* Desktop Grid Layout */}
                <ul className="layout">
                    {partnerLogos.map((partner, index) => (
                        <li key={index}><img loading="lazy" src={partner.src} alt={partner.alt} /></li>
                    ))}
                </ul>

                {/* Mobile Slider Layout */}
                <div className="partners-slider">
                    <Slider {...settings}>
                        {partnerLogos.map((partner, index) => (
                            <div key={index} className="partners-slide-item">
                                <img loading="lazy" src={partner.src} alt={partner.alt} />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    )
}
