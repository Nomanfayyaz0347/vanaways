'use client'

import React from 'react'
import Link from 'next/link'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { manufacturersData } from './manufacturerData'
import "./manufacturer-section.css"; // Ensure standard styles + mobile overrides are loaded

// Custom Arrows
const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`manufacturer-slider-arrow manufacturer-slider-next ${className}`}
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
            className={`manufacturer-slider-arrow manufacturer-slider-prev ${className}`}
            style={{ ...style, display: "flex" }}
            onClick={onClick}
            aria-label="Previous"
        >
            «
        </button>
    );
}

export const ManufacturerSectionMobile = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        variableWidth: false // Keep it simple first
    };

    return (
        <section className="manufacturer-strip">
            <div className="manufacturer-strip-popular ctr-triple">
                <div className="manufacturer-strip-intro" style={{ position: 'relative' }}>
                    <h2 className="h1">Van Manufacturers</h2>
                </div>

                <div className="manufacturer-slider-container">
                    <Slider {...settings} className="manufacturer-slider">
                        {manufacturersData.map((manufacturer, index) => (
                            <div key={index} className="manufacturer-slide-item">
                                <Link className="manufacturer-single active" href={manufacturer.href}>
                                    <img src={manufacturer.image} alt={manufacturer.name} width="72" height="72" />
                                    <div>
                                        <p>{manufacturer.name}</p>
                                        <p>{manufacturer.modelsCount}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </Slider>
                </div>

                <div className="view-all">
                    <Link href="/vans/manufacturers" className="button button-hover">
                        <span>Browse All Manufacturers</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
