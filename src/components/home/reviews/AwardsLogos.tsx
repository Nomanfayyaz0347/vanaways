'use client'

import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { awardsData } from '@/components/about/reviews/reviewsData';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import "./reviews-section.css";

const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`reviews-slider-arrow reviews-slider-next ${className}`}
            style={{ ...style, display: "flex", top: "50%", transform: "translateY(-50%)" }}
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
            className={`reviews-slider-arrow reviews-slider-prev ${className}`}
            style={{ ...style, display: "flex", top: "50%", transform: "translateY(-50%)" }}
            onClick={onClick}
            aria-label="Previous"
        >
            «
        </button>
    );
}

export const AwardsLogos = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false, // User usually wants arrows for sliders unless specified


    };

    return (
        <>
            {/* Desktop Layout (Matches original structure directly to inherit app.css) */}
            <div className="reviews-awards-inner awards-desktop">
                <div>
                    {awardsData.map((src, index) => (
                        <img key={index} src={getCloudinaryUrl(src)} alt="Award Logo" />
                    ))}
                </div>
            </div>

            {/* Mobile Slider Layout (Separate container to avoid inheriting .reviews-awards-inner > div styles) */}
            <div className="awards-slider">
                <Slider {...settings}>
                    {awardsData.map((src, index) => (
                        <div key={index} className="awards-slide-item">
                            <img src={getCloudinaryUrl(src)} alt="Award Logo" />
                        </div>
                    ))}
                </Slider>
            </div>
        </>
    )
}
