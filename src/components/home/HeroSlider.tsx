'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const heroSlides = [
    {
        href: "/vans/ford/transit-custom-280-l1-limited",
        title: "Ford Transit Custom",
        subtitle: "Limited",
        price: "£289.00",
        image: getCloudinaryUrl("/uploads/Ford%20Transit%20Custom%20280%20L1%20Diesel%20FWD%20Limited.png"),
        alt: "Ford Transit Custom Limited"
    },
    {
        href: "/vans/renault/trafic",
        title: "Renault Trafic",
        subtitle: "Advance",
        price: "£249.00",
        image: getCloudinaryUrl("/uploads/Renault%20Trafic%20HERO%20V13.png"),
        alt: "Renault Trafic Advance"
    },
    {
        href: "/vans/citroen/berlingo",
        title: "Citroën Berlingo",
        subtitle: "Enterprise Plus",
        price: "£169.00",
        image: getCloudinaryUrl("/uploads/Citron%20Berlingo%20HERO%20V13.png"),
        alt: "Citroën Berlingo Enterprise Plus"
    },
    {
        href: "/vans/land-rover/defender",
        title: "Land Rover Defender",
        subtitle: "Auto",
        price: "£362.00",
        image: getCloudinaryUrl("/uploads/Land%20Rover%20Defender%2090%20Diesel%20Auto.png"),
        alt: "Land Rover Defender Auto"
    },
    {
        href: "/vans/kia/pv5",
        title: "KIA PV5",
        subtitle: "Auto",
        price: "£153.00",
        image: getCloudinaryUrl("/uploads/KIA%20PV5%20CARGO%20ELECTRIC%20Auto.png"),
        alt: "KIA PV5 Auto"
    }
]

export function HeroSlider() {
    const gliderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let gliderInstance: any = null
        let autoplayInterval: NodeJS.Timeout | null = null

        const startAutoplay = () => {
            if (autoplayInterval) clearInterval(autoplayInterval)
            autoplayInterval = setInterval(() => {
                if (gliderInstance) {
                    const totalSlides = gliderInstance.slides.length
                    const currentIndex = gliderInstance.slide || 0
                    const nextIndex = (currentIndex + 1) % totalSlides
                    gliderInstance.scrollItem(nextIndex)
                }
            }, 5000)
        }

        const stopAutoplay = () => {
            if (autoplayInterval) {
                clearInterval(autoplayInterval)
                autoplayInterval = null
            }
        }

        const initGlider = () => {
            if (window.Glider && gliderRef.current) {
                try {
                    gliderInstance = new window.Glider(gliderRef.current, {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        draggable: true,
                        rewind: true,
                        arrows: {
                            prev: '.glider-prev-hero',
                            next: '.glider-next-hero'
                        },
                        responsive: [
                            {
                                breakpoint: 775,
                                settings: {
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                }
                            },
                            {
                                breakpoint: 1200,
                                settings: {
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                }
                            }
                        ]
                    })

                    startAutoplay()

                    const element = gliderRef.current
                    element.addEventListener('mouseenter', stopAutoplay)
                    element.addEventListener('mouseleave', startAutoplay)

                    return true
                } catch (e) {
                    console.error("Hero Glider init error", e)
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
            return () => {
                clearInterval(intervalId)
                stopAutoplay()
            }
        }

        return () => {
            stopAutoplay()
        }
    }, [])

    return (
        <div className="hero-offer">
            <div className="full-header-feature" ref={gliderRef}>
                {heroSlides.map((slide, index) => (
                    <Link key={index} href={slide.href} className="full-header-feature-inner">
                        <div className="feature-cta-box">
                            <div className="feature-name">
                                <div>
                                    <h2 className="h1 text-white">{slide.title}</h2>
                                    <p className="h4 text-white">{slide.subtitle}</p>
                                </div>
                            </div>
                            <div className="feature-price">
                                <span className="price-text text-white">
                                    <span>Monthly prices from</span> <span>(+&nbsp;VAT)</span>
                                </span>
                                <span className="price price-personal">
                                    {slide.price}
                                </span>
                            </div>
                        </div>
                        <div className="feature-img-ctr img-container">
                            <picture>
                                <img src={slide.image} alt={slide.alt} />
                            </picture>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="glider-arrows">
                <span role="button" aria-label="Previous" className="glider-arrow glider-prev glider-prev-hero">&nbsp;</span>
                <span role="button" aria-label="Next" className="glider-arrow glider-next glider-next-hero">&nbsp;</span>
            </div>
        </div>
    )
}
