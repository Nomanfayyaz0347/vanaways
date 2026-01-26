'use client';
import { useEffect, useRef } from 'react';
import { ColumnsPuffBlock as ColumnsPuffBlockType } from '../guidesData';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const ColumnsPuffBlock = ({ block }: { block: ColumnsPuffBlockType }) => {
    const gliderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initGlider = () => {
            if (block.variant === 'image-carousel' && gliderRef.current && (window as any).Glider) {
                try {
                    // Check if already initialized to prevent double init
                    if (gliderRef.current.classList.contains('glider-initialized')) {
                        return true;
                    }

                    new (window as any).Glider(gliderRef.current, {
                        slidesToShow: 1,
                        draggable: true,
                        dots: '.dots',
                        arrows: {
                            prev: '.glider-prev-custom',
                            next: '.glider-next-custom'
                        },
                        responsive: [
                            {
                                breakpoint: 775,
                                settings: {
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                }
                            }
                        ]
                    });
                    gliderRef.current.classList.add('glider-initialized');
                    return true;
                } catch (e) {
                    console.error("Glider init error", e);
                    return false;
                }
            }
            return false;
        };

        if (block.variant === 'image-carousel') {
            // Try to init immediately
            if (!initGlider()) {
                // If failed (library not loaded yet), poll for it
                const intervalId = setInterval(() => {
                    if (initGlider()) {
                        clearInterval(intervalId);
                    }
                }, 100);

                // Cleanup interval on unmount
                return () => clearInterval(intervalId);
            }
        }
    }, [block.variant]);

    return (
        <section className={`block-columns-puff ${block.spacing === 'short' ? 'spacing-short' : 'spacing-medium'}`}>
            {block.variant === 'image-left' || block.variant === 'image-right' ? (
                <div className={`column ${block.variant}`}>
                    {block.items.map((item, i) => (
                        // Ensure we have content to render text alongside image
                        item.content ? (
                            <div key={i} style={{ display: 'contents' }}>
                                <div className="image">
                                    <picture>
                                        <img
                                            src={getCloudinaryUrl(item.image)}
                                            alt={item.title || 'Guide Image'}
                                            loading="lazy"
                                            width={item.imageWidth}
                                            height={item.imageHeight}
                                        />
                                    </picture>
                                </div>
                                <div className="text" dangerouslySetInnerHTML={{ __html: item.content || '' }} />
                            </div>
                        ) : null
                    ))}
                </div>
            ) : (
                block.variant === 'image-carousel' ? (
                    <div className="glider-contain">
                        <div className="glider-arrows">
                            <span role="button" aria-label="Previous" className="glider-arrow glider-prev glider-prev-custom">&nbsp;</span>
                            <span role="button" aria-label="Next" className="glider-arrow glider-next glider-next-custom">&nbsp;</span>
                        </div>
                        <div className="image image-carousel glider draggable" ref={gliderRef}>
                            {block.items.map((item, i) => (
                                <picture key={i}>
                                    <img
                                        src={getCloudinaryUrl(item.image)}
                                        alt={item.title || 'Guide Image'}
                                        loading="lazy"
                                        width={item.imageWidth || 960}
                                        height={item.imageHeight || 732}
                                    />
                                </picture>
                            ))}
                        </div>
                        <div role="tablist" className="dots"></div>
                    </div>
                ) : (
                    <div className={`image ${block.variant === 'image-grid' ? 'image-grid image-grid--four-column' : ''}`}>
                        {block.items.map((item, i) => (
                            <div key={i} className="image-wrapper">
                                <picture>
                                    <img
                                        src={getCloudinaryUrl(item.image)}
                                        alt={item.title || 'Guide Image'}
                                        loading="lazy"
                                        width={item.imageWidth}
                                        height={item.imageHeight}
                                    />
                                </picture>
                            </div>
                        ))}
                    </div>
                )
            )}
        </section>
    );
};
