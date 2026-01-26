'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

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
        image: 'https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097253/New_Volkswagen_Transporter_2025_v13_hpkrhj.jpg',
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
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097252/New_Vauxhall_Vivaro_Van_bx8erc.jpg'),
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
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097245/New_Renault_Trafic_Sport_Van_viovmc.jpg'),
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
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097246/New_Shape_Citroen_Berlingo_Van_M_uz9lna.jpg'),
        link: '/vans/ford/transit-custom-280-l1-limited',
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodytype: 'Panel Van Medium',
            loadHeight: '1404mm',
            loadLength: '2554mm'
        }
    },
    {
        id: 5,
        name: 'Citroën Berlingo M Diesel',
        model: '1.5 100ps Van Enterprise Plus',
        price: '169',
        image: 'https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097253/New_Volkswagen_Transporter_2025_v13_hpkrhj.jpg',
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
        id: 6,
        name: 'Citroën Dispatch M Diesel',
        model: '1.5 BlueHDi 120ps Van Enterprise',
        price: '219',
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097252/New_Vauxhall_Vivaro_Van_bx8erc.jpg'),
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
        id: 7,
        name: 'Citroën Relay 35 L3 Diesel',
        model: '2.2 BlueHDi 140 Van Enterprise',
        price: '249',
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097245/New_Renault_Trafic_Sport_Van_viovmc.jpg'),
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
        id: 8,
        name: 'Ford Transit Custom',
        model: '2.0 EcoBlue 130ps Limited',
        price: '289',
        image: getCloudinaryUrl('https://res.cloudinary.com/dcmc0uaio/image/upload/v1769097246/New_Shape_Citroen_Berlingo_Van_M_uz9lna.jpg'),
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
                <Link href={deal.link} title={`View ${deal.name} deal`}>
                    <div className="deal-box-img">
                        <div className="inner">

                            <img
                                loading="lazy"
                                src={deal.image}
                                alt={deal.name}
                                onError={(e) => { e.currentTarget.src = getCloudinaryUrl('/themes/vanaways/img/placeholder.png') }}
                            />

                            <div className="deal-box-highlight module">
                                <span>3 Years Warranty & Breakdown Cover</span>
                            </div>
                        </div>
                    </div>

                    <div className="deal-box-title ">
                        <div className="deal-box-content">
                            <h3>
                                <span className="text-highlight">{deal.name}</span>
                            </h3>
                            <p className="text-grey">{deal.model}</p>
                        </div>
                    </div>

                    <div className="deal-box-tags ">
                        <span className="primary">
                            <span>Special Offer</span>
                        </span>
                        <span className="secondary">
                            <span>Fast Delivery</span>
                        </span>
                    </div>

                    <div className="deal-box-features ">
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

                    <div className="deal-box-bottom ">
                        <div className="price">
                            <div className="price-amount">
                                <p className="price-business active">
                                    <span>
                                        <span className="small"><span className="text-highlight medium">Monthly prices</span> available from</span>
                                        <span>(per month + VAT)</span>
                                    </span>

                                    <span>
                                        <span className="price text-highlight medium">&pound;{deal.price}.<span>00</span></span>
                                    </span>

                                </p>
                                {/* <Link href={deal.link} title={`View ${deal.name} deal`} className="button button-hover button-small button-green">
                                View Deal
                            </Link> */}
                            </div>
                        </div>
                    </div>
                </Link>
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
