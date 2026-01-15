'use client'

import { useEffect, useRef } from 'react'

interface Review {
    name: string;
    image: string;
    date: string;
    rating: number; // Percentage width for the stars
    text: string;
}

const reviewsData: Review[] = [
    {
        name: "Sarah Ward",
        image: "/themes/vanaways/img/reviews/Sarah-Ward.png",
        date: "01 September 2025",
        rating: 100,
        text: "\"We have used Vanaways on two occasions now and the customer service has always been great.  I contacted them as our team grew and withing 2 weeks we had the vans in our yard.  Quick and efficient service all round. Tyler in the delivery department kept me up to date throughout the process.  Would certainly recommend.\""
    },
    {
        name: "Michael Orimogunje",
        image: "/themes/vanaways/img/reviews/Michael-Orimogunje.png",
        date: "03 October 2025",
        rating: 100,
        text: "\"Vanaways is really great, from contacting them up to the delivery can't be smoother than it was. These guys are professionals and I believe the best in the industry. Thanks to Philip Jones, Ross Davies, Jihad Khan and one or two individuals I had contact with throughout the process. I recommend Vanaways and will use them again.\""
    },
    {
        name: "John Owens",
        image: "/themes/vanaways/img/reviews/John-Owens.png",
        date: "17 October 2025",
        rating: 100,
        text: "\"Fantastic service from start to finish. Liam took the time to listen to the vehicle that I wanted. Within 2 weeks the right vehicle was sourced and delivered\nJoe was on point with work out the logistics and taking care of my part ex with exception customer service\n\nThank you both\""
    },
    {
        name: "Charlie B",
        image: "/themes/vanaways/img/reviews/Charlie-B.png",
        date: "28 May 2025",
        rating: 100,
        text: "\"I recently bought a new Ranger Platinum from Vanaways. I dealt with Chris Baxter who helped make the whole process really straight forward and kept me up to date. I would highly recommend and look forward to further business! Many thanks\""
    },
    {
        name: "Stal",
        image: "/themes/vanaways/img/reviews/Stal.png",
        date: "31 October 2025",
        rating: 100,
        text: "\"Staff here are so courteous & helpful, genuine in how they talk rather than that dreaded ‘business speak’.\n\nReception and offices are modern & relaxing to be in, very cool music in background too!\n\nSome place just give you the basics - but I found Vanaways completely charming throughout, really appreciated thank you.\""
    }
];

const awardsData = [
    "/uploads/Awards-Logos-3-image(400x400).png",
    "/uploads/Broker%20News%20Awards%20(1)%20(1)-image(400x400).png",
    "/uploads/CC%20AND%20V%20AWARDS-image(400x400).jpg",
    "/uploads/Awards-Logos-6-image(400x400).png",
    "/uploads/WVA_Finalist%20Logo-300x250-MPU-image(400x400).jpg",
    "/uploads/Awards-Logos-8-image(400x400).png"
];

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

export function ReviewsSlider() {
    const gliderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const initGlider = () => {
            if (window.Glider && gliderRef.current) {
                try {
                    new window.Glider(gliderRef.current, {
                        slidesToShow: 1,
                        draggable: true,
                        arrows: {
                            prev: '.glider-prev-reviews',
                            next: '.glider-next-reviews'
                        },
                        responsive: [
                            {
                                breakpoint: 775,
                                settings: {
                                    slidesToShow: 2,
                                    slidesToScroll: 2,
                                }
                            },
                            {
                                breakpoint: 1024,
                                settings: {
                                    slidesToShow: 3,
                                    slidesToScroll: 3,
                                }
                            }
                        ]
                    })
                    return true
                } catch (e) {
                    console.error("Glider init error", e)
                    return false
                }
            }
            return false
        }

        if (!initGlider()) {
            const intervalId = setInterval(() => {
                if (initGlider()) {
                    clearInterval(intervalId)
                }
            }, 100)
            return () => clearInterval(intervalId)
        }
    }, [])

    return (
        <section className="reviews" id="reviews">
            <div className="reviews-heading ctr-double">
                <h2 className="h1 centered">Vanaways Reviews</h2>
            </div>
            <div className="reviews-content ctr-double">
                <div className="glider-arrows">
                    <span role="button" aria-label="Previous" className="glider-arrow glider-prev glider-prev-reviews">&nbsp;</span>
                    <span role="button" aria-label="Next" className="glider-arrow glider-next glider-next-reviews">&nbsp;</span>
                </div>
                <div className="glider-contain">
                    <div className="reviews-wrapper glider draggable" ref={gliderRef}>
                        {reviewsData.map((review, index) => (
                            <article key={index} className="review glider-slide">
                                <div className="review-top">
                                    <div className="review-top-inner">
                                        <img src={review.image} alt={review.name} width="46" height="46" />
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
                        ))}
                    </div>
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
                <div className="reviews-awards-inner">
                    <div>
                        {awardsData.map((src, index) => (
                            <img key={index} src={src} alt="Award Logo" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
