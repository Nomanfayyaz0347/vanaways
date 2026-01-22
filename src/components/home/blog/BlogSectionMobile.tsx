'use client'

import React from 'react'
import Link from 'next/link'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { blogData } from './blogData'
import { getCloudinaryUrl } from '@/lib/cloudinary'

// Custom Arrows
const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`blog-slider-arrow blog-slider-next ${className}`}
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
            className={`blog-slider-arrow blog-slider-prev ${className}`}
            style={{ ...style, display: "flex" }}
            onClick={onClick}
            aria-label="Previous"
        >
            «
        </button>
    );
}

export const BlogSectionMobile = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 5000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    return (
        <section className="blog-list-strip">
            <div className="ctr-double">
                <div className="blog-list-strip-intro" style={{ position: 'relative' }}>
                    <h1>Latest Van News</h1>
                </div>

                <div className="blog-strip-list-container">
                    <Slider {...settings} className="blog-strip-list-mobile">
                        {blogData.map((article) => (
                            <div className="blog-article" key={article.id}>
                                <Link href={article.href}>
                                    <div className="blog-article-img">
                                        {/* Using loading="eager" for the first slide to help LCP, lazy for others */}
                                        <img src={getCloudinaryUrl(article.image)} alt={article.alt} loading="lazy" />
                                    </div>
                                    <div className="blog-article-content">
                                        <h3>{article.title}</h3>
                                        <div className="blog-info">
                                            <img src={getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg")} alt="Vanaways" width="41" height="41" />
                                            <div className="blog-info-inner">
                                                <div className="blog-author">{article.author}</div>
                                                <div className="blog-date"><span>{article.date}</span></div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    )
}
