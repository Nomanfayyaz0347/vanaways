'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

declare global {
    interface Window {
        Glider: any;
    }
}

interface VanDeal {
    id: number;
    name: string;
    model: string;
    price: string;
    image: string;
    link: string;
    features: {
        transmission: string;
        fuelType: string;
        bodytype: string;
        loadHeight: string;
        loadLength: string;
    };
}

const vanDeals: VanDeal[] = [
    {
        id: 1,
        name: 'Citroën Berlingo M Diesel',
        model: '1.5 100ps Van Enterprise Plus',
        price: '169',
        image: '/uploads/New%20Shape%20Citroen%20Berlingo%20Van%20M.jpg',
        link: '/vans/citroen/berlingo',
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodytype: 'Panel Van Small',
            loadHeight: '1200mm',
            loadLength: '1817mm'
        }
    },
    {
        id: 2,
        name: 'Citroën Dispatch M Diesel',
        model: '1.5 BlueHDi 120ps Van Enterprise',
        price: '219',
        image: '/uploads/New%20Citroen%20Dispatch%20Panel%20Van.jpg',
        link: '/vans/citroen/dispatch',
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodytype: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        }
    },
    {
        id: 3,
        name: 'Citroën Relay 35 L3 Diesel',
        model: '2.2 BlueHDi 140 Van Enterprise',
        price: '249',
        image: '/uploads/New%20Citroen%20Relay%20Panel%20Van.jpg',
        link: '/vans/citroen/relay',
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodytype: 'Panel Van Large',
            loadHeight: '1932mm',
            loadLength: '3705mm'
        }
    },
    {
        id: 4,
        name: 'Ford Transit Custom',
        model: '2.0 EcoBlue 130ps Limited',
        price: '289',
        image: '/uploads/Ford%20Transit%20Custom%20280%20L1%20Diesel%20FWD%20Limited.png',
        link: '/vans/ford/transit-custom-280-l1-limited',
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodytype: 'Panel Van Medium',
            loadHeight: '1404mm',
            loadLength: '2554mm'
        }
    }
];

const featureConfig = [
    { key: 'transmission', icon: 'transmission.svg', label: 'Transmission' },
    { key: 'fuelType', icon: 'diesel.svg', label: 'Fuel Type' },
    { key: 'bodytype', icon: 'van.svg', label: 'Bodytype' },
    { key: 'loadHeight', icon: 'load-height.svg', label: 'Load Height' },
    { key: 'loadLength', icon: 'load-length.svg', label: 'Load Length' },
] as const;

export function FeaturedVanDeals() {
    const gliderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let autoplayInterval: NodeJS.Timeout | null = null;

        const initGlider = () => {
            if (window.Glider && gliderRef.current) {
                try {
                    const gliderInstance = new window.Glider(gliderRef.current, {
                        slidesToShow: 1,
                        draggable: true,
                        arrows: {
                            prev: '.glider-prev-featured',
                            next: '.glider-next-featured'
                        },
                        responsive: [
                            {
                                breakpoint: 775,
                                settings: {
                                    slidesToShow: 2,
                                    slidesToScroll: 1,
                                }
                            },
                            {
                                breakpoint: 1024,
                                settings: {
                                    slidesToShow: 3,
                                    slidesToScroll: 1,
                                }
                            }
                        ]
                    })

                    // Autoplay logic
                    if (autoplayInterval) clearInterval(autoplayInterval);
                    autoplayInterval = setInterval(() => {
                        gliderInstance.scrollItem('next')
                    }, 3000)

                    return true
                } catch (e) {
                    console.error("Featured Deals Glider init error", e)
                    return false
                }
            }
            return false
        }

        if (!initGlider()) {
            const checkInterval = setInterval(() => {
                if (initGlider()) {
                    clearInterval(checkInterval)
                }
            }, 100)
            return () => {
                clearInterval(checkInterval)
                if (autoplayInterval) clearInterval(autoplayInterval)
            }
        }

        return () => {
            if (autoplayInterval) clearInterval(autoplayInterval)
        }
    }, [])

    const renderVanCard = (deal: VanDeal) => (
        <div key={deal.id} className="deal-box">
            <div className="deal-box-inner">
                <div className="deal-box-img">
                    <div className="inner">
                        <Link href={deal.link} title={`View ${deal.name} deal`}>
                            <img
                                loading="lazy"
                                src={deal.image}
                                alt={deal.name}
                                onError={(e) => { e.currentTarget.src = '/themes/vanaways/img/placeholder.png' }}
                            />
                        </Link>
                        <div className="deal-box-highlight module">
                            <span>3 Years Warranty & Breakdown Cover</span>
                        </div>
                    </div>
                </div>

                <div className="deal-box-title padding">
                    <div className="deal-box-content">
                        <h3>
                            <Link className="text-highlight" href={deal.link}>{deal.name}</Link>
                        </h3>
                        <p className="text-grey">{deal.model}</p>
                    </div>
                </div>

                <div className="deal-box-tags padding">
                    <span className="primary">
                        <span>Special Offer</span>
                    </span>
                    <span className="secondary">
                        <span>Fast Delivery</span>
                    </span>
                </div>

                <div className="deal-box-features padding">
                    <div className="feature-list">
                        {featureConfig.map(feature => (
                            <div key={feature.key} className="feature">
                                <div className="feature-icon">
                                    <img src={`/themes/vanaways/img/icons/features/${feature.icon}`} width="30" height="30" alt={feature.label} />
                                </div>
                                <div className="feature-text">
                                    <span>{deal.features[feature.key]}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="deal-box-bottom padding">
                    <div className="price">
                        <div className="price-amount">
                            <p className="price-business active">
                                <span>
                                    <span className="small"><span className="text-highlight medium">Monthly prices</span> available from</span>
                                    <span>(per month + VAT)</span>
                                </span>
                                <Link href={deal.link} title={`View ${deal.name} deal`} className="button button-hover button-small button-green">
                                    View Deal
                                </Link>
                                <span>
                                    <span className="price text-highlight medium">&pound;{deal.price}.<span>00</span></span>
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <section className="offers-strip" id="special-offers-strip-van">
            <div className="ctr-double offers-strip-van">
                <div className="offers-strip-intro">
                    <div className="offers-strip-intro-left">
                        <h3 className="h1">Featured Van Deals</h3>
                    </div>
                    <div className="offers-strip-intro-right">
                        <div className="glider-arrows">
                            <span role="button" aria-label="Previous" className="glider-arrow glider-prev glider-prev-featured">&nbsp;</span>
                            <span role="button" aria-label="Next" className="glider-arrow glider-next glider-next-featured">&nbsp;</span>
                        </div>
                    </div>
                </div>

                <div className="offers-strip-ctr offers-strip-van" ref={gliderRef}>
                    {vanDeals.map(renderVanCard)}
                </div>

                <div className="offers-strip-bottom">
                    <Link href="/vans" className="button button-hover">
                        <span>Browse All Van Deals</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
