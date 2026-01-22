'use client'

import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { reviewsData, awardsData } from '@/components/about/reviews/reviewsData';
import "./reviews-section.css";
import { AwardsLogos } from './AwardsLogos';
import { getCloudinaryUrl } from '@/lib/cloudinary';

const GoogleLogo = () => (
    <svg id="Google_2015_logo" xmlns="http://www.w3.org/2000/svg" width="142.035" height="46.755" viewBox="0 0 142.035 46.755">
        <path d="M94.691,36.684A11.72,11.72,0,1,1,82.97,25,11.539,11.539,0,0,1,94.691,36.684Zm-5.131,0a6.607,6.607,0,1,0-13.18,0,6.607,6.607,0,1,0,13.18,0Z" transform="translate(-33.908 -12.079)" fill="#ea4335" />
        <path d="M142.691,36.684A11.72,11.72,0,1,1,130.97,25,11.539,11.539,0,0,1,142.691,36.684Zm-5.131,0a6.607,6.607,0,1,0-13.18,0,6.607,6.607,0,1,0,13.18,0Z" transform="translate(-56.624 -12.079)" fill="#fbbc05" />
        <path d="M189.628,25.706V46.681c0,8.628-5.088,12.152-11.1,12.152a11.126,11.126,0,0,1-10.356-6.885l4.467-1.859a6.454,6.454,0,0,0,5.884,4.146c3.851,0,6.237-2.376,6.237-6.848v-1.68h-.179a7.955,7.955,0,0,1-6.153,2.655A11.566,11.566,0,0,1,167.23,36.726c0-6.6,5.352-11.726,11.194-11.726a8.1,8.1,0,0,1,6.153,2.613h.179v-1.9h4.873Zm-4.509,11.02c0-4.114-2.744-7.122-6.237-7.122-3.54,0-6.505,3.008-6.505,7.122a6.706,6.706,0,0,0,6.505,7.037C182.374,43.763,185.119,40.8,185.119,36.726Z" transform="translate(-79.33 -12.079)" fill="#4285f4" />
        <path d="M220.5,3V37.239h-5V3Z" transform="translate(-102.173 -1.667)" fill="#34a853" />
        <path d="M246.436,40.524l3.982,2.655a11.629,11.629,0,0,1-9.734,5.178A11.431,11.431,0,0,1,229.09,36.674c0-6.948,5-11.684,11.02-11.684,6.063,0,9.029,4.825,10,7.433l.532,1.327-15.618,6.469a5.946,5.946,0,0,0,5.663,3.54,6.668,6.668,0,0,0,5.752-3.234Zm-12.258-4.2,10.44-4.335a4.523,4.523,0,0,0-4.335-2.476A6.409,6.409,0,0,0,234.178,36.321Z" transform="translate(-108.604 -12.074)" fill="#ea4335" />
        <path d="M18.76,22.035V17.079h16.7a16.424,16.424,0,0,1,.248,2.992c0,3.719-1.017,8.318-4.293,11.594-3.187,3.319-7.259,5.088-12.653,5.088A18.4,18.4,0,0,1,.36,18.612,18.4,18.4,0,0,1,18.765.47a17.286,17.286,0,0,1,12.432,5l-3.5,3.5a12.635,12.635,0,0,0-8.939-3.54A13.013,13.013,0,0,0,5.749,18.612,13.013,13.013,0,0,0,18.76,31.8a12.137,12.137,0,0,0,9.16-3.629,10.274,10.274,0,0,0,2.686-6.137Z" transform="translate(-0.36 -0.47)" fill="#4285f4" />
    </svg>
);

// Custom Arrows
const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <button
            className={`reviews-slider-arrow reviews-slider-next ${className}`}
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
            className={`reviews-slider-arrow reviews-slider-prev ${className}`}
            style={{ ...style, display: "flex" }}
            onClick={onClick}
            aria-label="Previous"
        >
            «
        </button>
    );
}

import { usePathname } from 'next/navigation';

export const ReviewsSlider = () => {
    const pathname = usePathname();
    const [slidesToShow, setSlidesToShow] = React.useState(1);

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 992) {
                setSlidesToShow(3);
            } else if (window.innerWidth >= 768) {
                setSlidesToShow(2);
            } else {
                setSlidesToShow(1);
            }
        };

        // Set initial value
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: slidesToShow,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
    };

    return (
        <section className="reviews" id="reviews">
            <div className="reviews-heading ctr-double">
                <h2 className="h1 centered">Vanaways Reviews</h2>
            </div>
            <div className="reviews-content ctr-double">
                {/* Removed glider-arrows container as they are now integrated in slider */}
                <div className="reviews-slider-container">
                    <Slider {...settings} className="reviews-slider">
                        {reviewsData.map((review, index) => (
                            <div key={index} className="review-slide-wrapper">
                                <article className="review" style={{ height: '100%', marginBottom: 0 }}>
                                    <div className="review-top">
                                        <div className="review-top-inner">
                                            <img src={getCloudinaryUrl(review.image)} alt={review.name} width="46" height="46" />
                                            <div>
                                                <p className="review-name">{review.name}</p>
                                                <p className="review-timestamp">{review.date}</p>
                                            </div>
                                        </div>
                                        <div className="review-stars star-rating">
                                            <span className="star-rating-active star-rating-active--gold" style={{ width: `${review.rating}%` }}></span>
                                        </div>
                                    </div>
                                    <p className="review-text">{review.text}</p>
                                </article>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <div className="reviews-buttons ctr-double">
                <div className="review-stars star-rating">
                    <span className="star-rating-active star-rating-active--gold" style={{ width: '96%' }}></span>
                </div>
                <div className="review-text"><span className="medium">4.8</span> out of <span className="medium">5</span> from <span className="medium">473</span> reviews</div>
                <a href="https://g.page/r/CYHtci5N6eV1EAE" target="_blank" title="Read Our Reviews">
                    <GoogleLogo />
                </a>
            </div>

            <div className="reviews-awards ctr-double">
                <AwardsLogos />
            </div>
        </section>
    )
}
